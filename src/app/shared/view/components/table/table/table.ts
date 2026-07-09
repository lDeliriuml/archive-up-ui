import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect, ElementRef,
  inject,
  input,
  output,
  signal, TemplateRef, untracked, viewChildren, WritableSignal,
} from '@angular/core';
import {
  DELAY_TIME_DBLCLICK,
  LIST_IS_EMPTY, TABLE_SEARCH_TYPE,
  TABLE_SIZE, TableSize, TableFilterState, TABLE_FILTER_STATE
} from '../table.config';
import {DEFAULT_LANGUAGE, Language, TextT} from '../../../../translate/translate.config';
import {SharedTranslateService} from '../../../../translate/shared-translate.service';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {TranslatePipe} from '@ngx-translate/core';
import {
  DEFAULT_PAGE_NUMBER,
  DEFAULT_SORT_COLUMN,
  DEFAULT_SORT_DIRECTION, DEFAULT_SORT_DIRECTION_INNER,
  SearchConfig, SORT_DIRECTION, SortDirection
} from '../../../../model/search/search.config';
import {ABase} from '../../../../model/dto/a-base';
import {ABaseSearch} from '../../../../model/search/a-base-search';
import {
  DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  SharedChecker
} from '../../../../shared-constant.config';
import {distinctUntilChanged, Subject} from 'rxjs';
import {SharedEventsService} from '../../../../service/shared-events.service';
import {TableSelectedStore} from '../model/store/table-selected-store';
import {BaseSearch} from '../../../../model/search/base-search';
import {TableColorStore} from '../model/store/table-color-store';
import {NgbDropdown, NgbDropdownMenu, NgbDropdownToggle, NgbTooltip} from '@ng-bootstrap/ng-bootstrap';
import {NgTemplateOutlet} from '@angular/common';
import {CloseContextmenuDirective} from '../../../../close-contextmenu.directive';
import {AuthAccessDirective} from '../../../../auth/auth-access.directive';
import {ScreenService} from '../../../../service/screen/screen.service';
import {ScreenStore} from '../../../../service/screen/model/screen-store';
import {TableFilterStore} from '../model/store/table-filter-store';

type SortAndPageFields = Pick<ABaseSearch, 'pageNumber' | 'sortColumn' | 'sortDirection'>;

@Component({
  selector: 'avi-table',
  imports: [
    TranslatePipe,
    NgbTooltip,
    NgTemplateOutlet,
    CloseContextmenuDirective,
    AuthAccessDirective,
    NgbDropdownMenu,
    NgbDropdown,
    NgbDropdownToggle
  ],
  templateUrl: './table.html',
  styleUrl: './table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Table <T extends ABase & Record<string, any>, S extends ABaseSearch>{
  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  protected readonly TABLE_FILTER_STATE = TABLE_FILTER_STATE;
  private readonly rowList = viewChildren('trInBody', {read: ElementRef});
  private readonly ddmFilterField = viewChildren('ddmFilterField', {read: NgbDropdown});

  private readonly sService = inject(ScreenService);
  private readonly stService = inject(SharedTranslateService);
  private readonly seService = inject(SharedEventsService);
  private readonly destroyRef = inject(DestroyRef);

  //обязательный параметр, содержащий массив объектов для отображения в таблице
  readonly objectListInput = input.required<T[]>();
  //обязательный параметр, содержащий массив наименований свойств объектов из objectListInput, которые необходимо отобразить в таблице
  readonly objectShowFieldListInput = input.required<string[]>();
  //параметр отвечающий за размер таблицы (в целом он автоматически передает нужный класс)
  readonly tableSize = input<TableSize>(TABLE_SIZE.Normal);
  //параметр, содержащий поисковый объект для сортировки и фильтрации таблицы (обычно нужен для постраничного отображения)
  readonly searchObjectInput = input<S | null>(null);
  //параметр, содержащий текст для отображения, когда objectListInput пуст
  readonly textIfObjectListIsEmptyInput = input<TextT | string>(LIST_IS_EMPTY);
  //параметр, содержащий объект, который должен быть помечен в таблице как выбранный
  readonly selectedObjectInput = input<T | null>(null);
  //параметр, содержащий массив объектов для применения разных классов
  readonly colorByConditionListInput = input<TableColorStore[] | null>(null);
  //параметр, содержащий шаблон отображаемого контекстного меню
  readonly contextMenuTemplate = input<TemplateRef<any> | null>(null);
  //
  readonly tableFilterMap= input<Map<string, TableFilterStore>>(new Map());

  //выбранный объект (строка) в таблице, который отправляется родителю при клике на него
  readonly selectedObjectOutput = output<TableSelectedStore<T>>();
  //событие, которое отправляется родителю при необходимости очистить весь фильтр и получить новый objectListInput
  readonly reloadTable = output<void>();

  protected readonly tooltipIsHide = signal(false);
  private readonly windowSize = signal<ScreenStore>(new ScreenStore(0, 0));
  private readonly currentLanguage = signal<Language>(DEFAULT_LANGUAGE);
  protected readonly errorRequiredParameters = signal<string | null>(null);
  protected readonly currentSearchType = computed(() =>
    this.searchObjectInput() ? TABLE_SEARCH_TYPE.Outer : TABLE_SEARCH_TYPE.Inner);
  protected readonly searchObject = signal<S | BaseSearch | null>(null);//надо потому что есть внутренняя сортировка
  protected readonly textInfo = signal<string | null>(null);
  protected readonly objectList = signal<T[]>([]);//надо потому что есть внутренняя сортировка
  private readonly DEFAULT_SORT_COLUMN_INNER = computed(() => {
    const fieldList = this.objectShowFieldListInput();
    return fieldList.length > 0 ? fieldList[0] : '';
  });
  protected readonly currentSortColumn = computed(() => this.searchObject()?.sortColumn.trim() ?? '');
  protected readonly currentSortDirection = computed(() => this.searchObject()?.sortDirection ?? SORT_DIRECTION.Null);
  protected readonly currentSortDirectionIconClass = computed(() => {
    const currentSortDirection = this.currentSortDirection();
    return currentSortDirection === SORT_DIRECTION.Asc ? 'bi-sort-down-alt' : 'bi-sort-down';
  });
  protected readonly positionContextMenu = signal({x: 0, y: 0});
  protected readonly showContextMenu = signal(false);

  private searchSubject = new Subject<S | BaseSearch>();
  private timeoutDBLClickId?: number;


  //поисковый объект, который отправляется родителю при изменении
  searchObjectChange = output<SortAndPageFields>();


  constructor() {
    this.initEffects();
    this.initSubscriptions();
    this.destroyRef.onDestroy(() => {
      if(this.timeoutDBLClickId)
        clearTimeout(this.timeoutDBLClickId)
    });
  }
  //инициализация эффектов
  private initEffects() {
    effect(() => {
      if (this.requiredParametersIsCorrect())
        untracked(() => this.initObjectValue());
    });
    effect(() => {
      const textInfo = this.textIfObjectListIsEmptyInput();
      this.setTranslateTextInSignal(textInfo, this.textInfo);
    });
    effect(() => {
      this.tableFilterMap();
      untracked(() => this.ddmFilterField().forEach(ddm => {
        if (ddm.isOpen()) ddm.close();
      }));
    });
  }
  //инициализация подписок
  private initSubscriptions() {
    this.subCurrentLanguage();
    this.subWindowSize();
    this.subTooltipState();
    this.subSearchSubject();
  }
  //подписка на получение текущего языка
  private subCurrentLanguage() {
    this.seService.getCurrentLanguage()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(currentLanguage => {
        if (!currentLanguage) return;

        this.currentLanguage.set(currentLanguage);
      });
  }
  //подписка на изменение размеров экрана
  private subWindowSize() {
    this.sService.getCurrentWindowsSize()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(size => {
        this.windowSize.set(size);
      });
  }
  //подписка на получение статуса отображения tooltip
  private subTooltipState() {
    this.seService.getTooltipState()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(state => {
        if (SharedChecker.isNull(state)) return;

        this.tooltipIsHide.set(!state);
      });
  }


  //подписка на изменение поискового объекта todo надо менять весь объект т.к. фильтры будут от сюда гнаться (или нет???)
  private subSearchSubject() {





    this.searchSubject
      .pipe(
        distinctUntilChanged((previous, current) =>
          previous.sortColumn === current.sortColumn &&
          previous.sortDirection === current.sortDirection &&
          previous.pageNumber === current.pageNumber ),
        takeUntilDestroyed(this.destroyRef))
      .subscribe(searchObjectTmp => {
        if (this.currentSearchType() === TABLE_SEARCH_TYPE.Outer) {
          const sortAndPageFields: SortAndPageFields = {
            pageNumber: searchObjectTmp.pageNumber,
            sortColumn: searchObjectTmp.sortColumn,
            sortDirection: searchObjectTmp.sortDirection
          };
          this.searchObjectChange.emit(sortAndPageFields);
        }
        else {
          const sortedObjectList = SearchConfig.sortObjectsOnNumberOrStringField(
            this.objectListInput(), searchObjectTmp.sortColumn, searchObjectTmp.sortDirection)
          this.objectList.set([...sortedObjectList]);
        }
      });
  }


  //создать событие о необходимости сбросить фильтр и заново загрузить данные таблицы
  onReloadTable() {
    this.reloadTable.emit();
  }
  //установка текста в сигнал из файла перевода
  private setTranslateTextInSignal(text: TextT | string, signal: WritableSignal<any>) {
    if (!text || text === '') return;
    this.stService.getTranslateText(text)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: translateText => {
          signal.set(translateText);
        }
      });
  }
  //проверка всех важных моментов для отображения таблицы
  private requiredParametersIsCorrect() {
    this.errorRequiredParameters.set(null);

    const objectList = this.objectListInput();
    //проверка на наличие массива объектов для отображения (может быть пустым [])
    if(SharedChecker.isNorU(objectList)) {
      this.setTranslateTextInSignal(new TextT('SHARED.TABLE.ERROR.OBJECT-LIST-IS-UNDEFINED'), this.errorRequiredParameters);
      return false;
    }

    const objectShowFieldList = this.objectShowFieldListInput();
    //проверка наличие массива полей, необходимые для отображения в таблице
    if(SharedChecker.isNorU(objectShowFieldList)) {
      this.setTranslateTextInSignal(new TextT('SHARED.TABLE.ERROR.FIELD-LIST-IS-UNDEFINED'), this.errorRequiredParameters);
      return false;
    }

    //проверка массива полей, необходимых для отображения в таблице, на отсутствие элементов
    if(SharedChecker.isEmptyArray(objectShowFieldList)) {
      this.setTranslateTextInSignal(new TextT('SHARED.TABLE.ERROR.FIELD-LIST-IS-EMPTY'), this.errorRequiredParameters);
      return false;
    }

    //если массив объектов есть, но он пуст, то сразу возвращаем true, т.к. сортировку и выбор элемента делать не на чем
    if (SharedChecker.isEmptyArray(objectList)) return true;

    //проверяем что все переданные поля для отображения в таблице есть в списке свойств объектов
    const missingField = objectShowFieldList.find(field => !Object.keys(objectList[0]).includes(field));
    if (missingField) {
      this.setTranslateTextInSignal(new TextT('SHARED.TABLE.ERROR.OBJECT-NOT-INCLUDE-FIELD', missingField), this.errorRequiredParameters);
      return false;
    }

    return true;
  }
  //инициализация объектов после проверки в requiredParametersIsCorrect
  private initObjectValue() {
    if (this.currentSearchType() === TABLE_SEARCH_TYPE.Outer) {
      this.searchObject.set(this.searchObjectInput());
      this.objectList.set([...this.objectListInput()]);
    } else {
      const sortColumnInner = this.DEFAULT_SORT_COLUMN_INNER();
      this.searchObject.set(new BaseSearch(sortColumnInner, DEFAULT_SORT_DIRECTION_INNER));
      const sortedObjectList = SearchConfig.sortObjectsOnNumberOrStringField(
        this.objectListInput(), sortColumnInner, DEFAULT_SORT_DIRECTION_INNER);
      this.objectList.set([...sortedObjectList]);
    }
  }
  //передача выбранного объекта в родительский компонент
  private outputSelectedObject(object: T, isShow: boolean = false, isContextMenu: boolean = false) {
    this.selectedObjectOutput.emit(new TableSelectedStore(object, isShow, isContextMenu));
  }
  //сортировка таблицы (переход на первую страницу при постраничности)
  onSort(field: string) {
    const searchObject = this.searchObject();
    if (SharedChecker.isNorU(searchObject)) return;

    const newSortParams = this.calculateNewSortParams(field, searchObject.sortColumn, searchObject.sortDirection);
    const searchObjectUpdate: S | BaseSearch = {...searchObject,
      sortColumn: newSortParams.sortColumn,
      sortDirection: newSortParams.sortDirection,
      pageNumber: DEFAULT_PAGE_NUMBER};
    this.searchObject.set(searchObjectUpdate);
    this.searchSubject.next(searchObjectUpdate);
  }
  //расчет новых параметров для сортировки
  private calculateNewSortParams(newField: string, oldField: string, currentDirection: SortDirection) {
    if (newField !== oldField) {
      return {
        sortColumn: newField,
        sortDirection: this.calculateNewSortDirection(SORT_DIRECTION.Null)
      }
    }

    const newSortDirection = this.calculateNewSortDirection(currentDirection);
    if (newSortDirection === SORT_DIRECTION.Null) {
      return {
        sortColumn: this.getDefaultSortColumn(),
        sortDirection: this.getDefaultSortDirection()
      }
    }

    return {
      sortColumn: newField,
      sortDirection: newSortDirection
    }
  }
  //расчет нового направления сортировки
  private calculateNewSortDirection(currentDirection: SortDirection) {
    return this.currentSearchType() === TABLE_SEARCH_TYPE.Outer ?
      SearchConfig.changeSortDirectionDAN(currentDirection) : SearchConfig.changeSortDirectionADN(currentDirection);
  }
  //получить стандартную колонку для сортировки
  private getDefaultSortColumn(): string {
    return this.currentSearchType() === TABLE_SEARCH_TYPE.Outer ? DEFAULT_SORT_COLUMN : this.DEFAULT_SORT_COLUMN_INNER();
  }
  //получить стандартное направление для сортировки
  private getDefaultSortDirection(): SortDirection {
    return this.currentSearchType() === TABLE_SEARCH_TYPE.Outer? DEFAULT_SORT_DIRECTION : DEFAULT_SORT_DIRECTION_INNER;
  }
  //получение необходимых классов для строки в tbody
  getRowClasses(object: T) {
    const selectedObject = this.selectedObjectInput();
    const classList = [];
    const colorClass = this.getColorClass(object);
    if (!SharedChecker.isNull(colorClass)) classList.push(colorClass);
    if (SharedChecker.isEqual(object.id, selectedObject?.id)) classList.push('active');
    return classList.join(' ');
  }
  //получение необходимого класса с цветом фона при выполнении условий
  private getColorClass(object: T) {
    const colorByConditionListInput = this.colorByConditionListInput();
    if (SharedChecker.isNull(colorByConditionListInput) || SharedChecker.isEmptyArray(colorByConditionListInput)) return null;

    const matchingCondition = colorByConditionListInput
      .find(cbc => this.matchesCondition(object[cbc.fieldName], cbc.fieldValue));
    return matchingCondition?.colorClassName ?? null;
  }
  //проверка совпадения условия
  private matchesCondition(currentValue: any, expectedValue: string | number | boolean) {
    if (SharedChecker.isString(currentValue) && SharedChecker.isString(expectedValue)) return currentValue.includes(expectedValue);
    if (SharedChecker.isNumber(currentValue) && SharedChecker.isNumber(expectedValue)) return currentValue === expectedValue;
    if (SharedChecker.isBoolean(currentValue) && SharedChecker.isBoolean(expectedValue)) return currentValue === expectedValue;
    return false;
  }
  //перемещаемся на строку выше
  moveRowFocusUp(index: number) {
    if (index <= 0) return;

    this.changeRowFocus(index - 1);
  }
  //перемещаемся на строку ниже
  moveRowFocusDown(index: number) {
    if (index >= this.rowList().length-1) return;

    this.changeRowFocus(index + 1);
  }
  //фокусируемся на нужной строке
  private changeRowFocus(index: number) {
    const row = this.rowList()[index].nativeElement;
    row.focus();
  }
  //выбор и отмена выбора объекта в таблице
  onSelectObject(object: T) {
    clearTimeout(this.timeoutDBLClickId);
    this.timeoutDBLClickId = setTimeout(() => {
      this.outputSelectedObject(object);
    }, DELAY_TIME_DBLCLICK);
  }
  //выбор и открытие на просмотр элемента в таблице
  onSelectAndViewObject(object: T) {
    clearTimeout(this.timeoutDBLClickId);
    this.outputSelectedObject(object, true);
  }
  //показываем контекстное меню
  onShowContextMenu(event: MouseEvent, object: T) {
    //если шаблона своего контекстного меню нет, то отображаем стандартное
    if (!this.contextMenuTemplate()) return;

    event.preventDefault();//останавливаем стандартное событие ПКМ вообще
    this.outputSelectedObject(object, false, true);//отправляем выбранный объект родителю
    //получаем начальную позицию отображения контекстного меню смещенного влево и наверх на 5 px
    this.positionContextMenu.set({x: event.clientX - 5, y: event.clientY - 5});
    //todo надо получить размер экрана (метод _resizeWindow), получить размер контекстного меню,
    // проверить что начало отображения + размер контекстного меню не выходят за пределы размера экрана
    // и в случае выхода за пределы отображать либо не стандартно вниз вправо а сместить вверх/влево на размер самого меню
    this.showContextMenu.set(true);//разрешаем показать контекстное меню
  }
  //получение отображаемого текста в ячейке
  getTextForCell(value: any): string {
    if (SharedChecker.isNorU(value)) return '';
    if (SharedChecker.isBoolean(value)) return value ? 'Да' : 'Нет';//todo можно добавить перевод в будущем
    if (SharedChecker.isDate(value)) return value.toLocaleDateString(this.currentLanguage(), {day: '2-digit', month: '2-digit', year: 'numeric'});
    return String(value);
  }
  //скрываем контекстное меню
  onHiddenContextMenu() {
    this.showContextMenu.set(false);
  }
}

