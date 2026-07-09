import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {CncProgramSetService} from '../../../data/service/store/cnc-program-set.service';
import {
  CNC_PROGRAM_SET_VIEW_FIELD_LIST,
  CNC_PROGRAM_SET_VIEW_OPER_TEH_FIELD_LIST,
  CncProgramSetViewStore
} from '../../../data/model/store/cnc-program-set/cnc-program-set-view-store';
import {FontSizeEnum} from '../../../app-constant.config';
import {DialogModeEnum, DialogResultEnum} from '../../../shared/open-dialog/dialog.config';
import {EventsService} from '../../../data/service/events.service';
import {DialogsService} from '../../../data/service/dialogs.service';
import {CncProgramSetSearch} from '../../../data/model/search/cnc-program-set-search';
import {
  LIST_IS_EMPTY,
  TABLE_FILTER_STATE, TABLE_FILTER_TYPE,
  TABLE_PAGE_SIZE,
  TABLE_SIZE, TableFilterState, TableFilterType
} from '../../../shared/view/components/table/table.config';
import {RoleStore} from '../../../shared/auth/model/store/role-store';
import {ROLE_UNDEFINED, UserRoleAppEnum} from '../../../shared/auth/auth.config';
import {takeUntilDestroyed, toObservable} from '@angular/core/rxjs-interop';
import {CncProgramSetStore} from '../../../data/model/store/cnc-program-set/cnc-program-set-store';
import {DialogResultStore} from '../../../shared/open-dialog/model/store/dialog-result-store';
import {TextT} from '../../../shared/translate/translate.config';
import {
  DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  DELAY_TIME_SEARCH,
  SharedChecker
} from '../../../shared/shared-constant.config';
import {FilterForSet} from '../filter-for-set/filter-for-set.component';
import {Table} from '../../../shared/view/components/table/table/table';
import {TablePaginator} from '../../../shared/view/components/table/table-paginator/table-paginator';
import {TableSelectedStore} from '../../../shared/view/components/table/model/store/table-selected-store';
import {TranslatePipe} from '@ngx-translate/core';
import {NgbDropdownItem, NgbTooltip} from '@ng-bootstrap/ng-bootstrap';
import {AuthAccessDirective} from '../../../shared/auth/auth-access.directive';
import {debounceTime, distinctUntilChanged} from 'rxjs';
import {TableFilterForSet} from '../table-filter-for-set/table-filter-for-set';
import {TableFilterStore} from '../../../shared/view/components/table/model/store/table-filter-store';

@Component({
  selector: 'app-program-set',
  imports: [
    FilterForSet,
    TablePaginator,
    Table,
    TranslatePipe,
    NgbTooltip,
    AuthAccessDirective,
    NgbDropdownItem,
    TableFilterForSet
  ],
  templateUrl: './program-set.html',
  styleUrl: './program-set.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgramSet {
  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  protected readonly TABLE_SIZE = TABLE_SIZE;
  protected readonly DialogModeEnum = DialogModeEnum;
  protected readonly UserRoleAppEnum = UserRoleAppEnum;

  private readonly destroyRef = inject(DestroyRef);
  private readonly nService = inject(NotificationService);
  private readonly eService = inject(EventsService);
  private readonly dService = inject(DialogsService);
  private readonly programSetService = inject(CncProgramSetService);

  fontSize = signal(FontSizeEnum.NORMAL);
  currentRole = signal<RoleStore>(ROLE_UNDEFINED);
  protected readonly tooltipIsHide = signal(false);
  programSetSearch = signal<CncProgramSetSearch>(new CncProgramSetSearch());
  programSetViewTextTable = signal<TextT | string>(new TextT(LIST_IS_EMPTY));
  programSetViewFieldList = signal<string[]>(CNC_PROGRAM_SET_VIEW_FIELD_LIST);
  programSetViewList = signal<CncProgramSetViewStore[]>([]);
  programSetViewTotalFounded = signal<number>(0);
  programSetPageSizeList = [TABLE_PAGE_SIZE.Value10, TABLE_PAGE_SIZE.Value20, TABLE_PAGE_SIZE.Value50];

  selectedProgramSetView = signal<CncProgramSetViewStore | null>(null);
  selectedProgramSet = signal<CncProgramSetStore | null>(null);
  selectedProgramSetViewIsView = false;

  tableFilterMap = signal<Map<string, TableFilterStore>>(new Map());
  tableFilterMap2 = signal<Map<string, TableFilterStore>>(new Map());

  constructor() {
    this.subTooltipState();
    this.subFontSize();
    this.subSelectedProgramSet();
    this.subCurrentRole();//это должно быть перед _getFilterProgramSet
    this.subChangeProgramSetSearch();
    this.initFilterProgramSet();
    effect(() => {
      this.getProgramSet(this.selectedProgramSetView());
    });


    effect(() => {
      const programSetViewFieldList = this.programSetViewFieldList();
      const tableFilterMap = new Map<string, TableFilterStore>();
      programSetViewFieldList.forEach(field => {
        switch (field) {
          // case 'id':
          //   tableFilterMap.set(field, new TableFilterStore(field, TABLE_FILTER_STATE.NotSet, TABLE_FILTER_TYPE.Number));
          //   break;
          // case 'oboznTp':
          //   tableFilterMap.set(field, new TableFilterStore(field, TABLE_FILTER_STATE.NotSet));
          //   break;
          // case 'description':
          //   tableFilterMap.set(field, new TableFilterStore(field, TABLE_FILTER_STATE.NotSet, TABLE_FILTER_TYPE.Textarea));
          //   break;
          default:
            tableFilterMap.set(field, new TableFilterStore(field, TABLE_FILTER_STATE.Auto));
            break;
        }
      });
      this.tableFilterMap.set(tableFilterMap)
    });
  }

  change(tableFilterMap: Map<string, TableFilterStore>) {
    const updateTFMap = new Map (tableFilterMap);
    const psvfList = this.programSetViewFieldList();
    const search: CncProgramSetSearch & Record<string, any> = this.programSetSearch();

    psvfList.forEach(field => {
      const tableFilter = updateTFMap.get(field);
      if (SharedChecker.isNorU(tableFilter)) return;
      tableFilter.data = {value: search[field]};
    })
    this.tableFilterMap.set(updateTFMap);
  }

  //подписка на получение статуса отображения tooltip
  private subTooltipState() {
    this.eService.getTooltipState()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(state => {
        if (SharedChecker.isNull(state)) return;

        this.tooltipIsHide.set(!state);
      });
  }
  //подписка на получение размера текста в таблицах
  subFontSize() {
    this.eService.getFontSizeArchiveUp()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(newFS => {
        if (SharedChecker.isNull(newFS))
          return;

        this.fontSize.set(newFS);
      });
  }
  //подписка на получение выбранного комплекта
  subSelectedProgramSet() {
    this.eService.getSelectedProgramSet()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(selectedProgramSet => {
        this.selectedProgramSet.set(selectedProgramSet);
      });
  }
  //подписка на получение текущей роли
  subCurrentRole() {
    this.eService.getCurrentRole()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(currentRole => {
        if (!currentRole)
          return;
        this.currentRole.set(currentRole);
        this.resetTableProgramSet('SHARED.TABLE.IS-LOADING');
        this.initTableFieldList();
        this.programSetSearch.set(new CncProgramSetSearch());
      });
  }
  //подписка на изменение поискового объекта комплектов УП
  subChangeProgramSetSearch() {
    toObservable(this.programSetSearch)
      .pipe(
        debounceTime(DELAY_TIME_SEARCH),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef))
      .subscribe(programSetSearch => {
        this.eService.setFilterProgramSet(programSetSearch);
        this.change(this.tableFilterMap());
        this.searchProgramSet(programSetSearch);
      });
  }
  //получение фильтра для комплектов УП
  initFilterProgramSet() {
    const programSetSearch = this.eService.getFilterProgramSetValue();
    if (programSetSearch) {
      this.programSetSearch.set({...programSetSearch});
    }
  }
  //инициализация нужных столбцов таблицы
  initTableFieldList() {
    switch (this.currentRole().name) {
      case UserRoleAppEnum.OPERATOR:
      case UserRoleAppEnum.OMIRUP:
      case UserRoleAppEnum.TOCHPU:
        this.programSetViewFieldList.set(CNC_PROGRAM_SET_VIEW_OPER_TEH_FIELD_LIST);
        break;
      default:
        this.programSetViewFieldList.set(CNC_PROGRAM_SET_VIEW_FIELD_LIST);
    }
  }
  //получение полных данных выбранного комплекта
  getProgramSet(programSetView: CncProgramSetViewStore | null) {
    if (!programSetView?.id) {
      this.eService.setSelectedProgramSet(null);
      return;
    }
    this.programSetService.read(programSetView.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(programSet => {
        this.eService.setSelectedProgramSet(programSet);
        if (this.selectedProgramSetViewIsView && programSet)
          this.onActionProgramSet(DialogModeEnum.VIEW, programSet);
      });
  }
  //выбор конкретного комплекта из таблицы
  onSelectProgramSetView(tableSelectedStore: TableSelectedStore<CncProgramSetViewStore>) {
    const selectedProgramSetView = {...tableSelectedStore.selectedObject};//делаем клон выбранного комплекта
    //если вызвали контекстное меню или двойной клик по комплекту, то
    if (tableSelectedStore.isContextMenu || tableSelectedStore.isShow) {
      this.selectedProgramSetViewIsView = tableSelectedStore.isShow;//ставим флаг просмотра пришедшим из таблицы
      this.selectedProgramSetView.set(selectedProgramSetView);//выбранный комплект запоминаем
      return;//выходим из метода
    }
    //при обычном выборе (без контекстного и двойного клика)
    this.selectedProgramSetViewIsView = false;//флаг просмотра ставим как false
    //если id выбранного комплекта не равен id комплекта, выбранного до него, то
    if (selectedProgramSetView.id !== this.selectedProgramSetView()?.id) {
      this.selectedProgramSetView.set(selectedProgramSetView);//делаем комплект выбранным
    } else {//иначе
      this.selectedProgramSetView.set(null);//убираем выбор с выбранного комплекта
    }
  }
  //действия с комплектом
  onActionProgramSet(dialogMode: DialogModeEnum, programSet: CncProgramSetStore | null = null) {
    if (![DialogModeEnum.ADD, DialogModeEnum.CREATE].includes(dialogMode) && !programSet)
      return this.nService.showNegative(new TextT('DIALOG.PROGRAM-SET.IS-EMPTY'));

    this.dService.openProgramSetActionDialog(dialogMode, programSet)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((dialogResult: DialogResultStore) => {
        if ([DialogResultEnum.ACCEPT, DialogResultEnum.CONFIRM].includes(dialogResult.result)) {
          if (DialogModeEnum.DOWNLOAD === dialogMode)
            return;
          this.selectedProgramSetView.set(null);
          this.searchProgramSet(this.programSetSearch());//todo можно сделать отдельно редактирование и заменять только объект редактирования  и не снимать выбор
        }
      });
  }
  //поиск комплектов
  searchProgramSet(programSetSearch: CncProgramSetSearch) {
    if (this.currentRole().name === UserRoleAppEnum.OPERATOR && SharedChecker.isNorU(programSetSearch.machineId)) {
      this.resetTableProgramSet('TABLE.PROGRAM.SELECT-MACHINE');
      return;
    }

    this.programSetViewTextTable.set(new TextT('SHARED.TABLE.IS-LOADING'));
    this.programSetService.searchPageView(programSetSearch)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(programSetOnPage => {
        if (programSetOnPage) {
          this.programSetViewList.set(programSetOnPage.content);
          this.programSetViewTotalFounded.set(programSetOnPage.totalElements);
          this.programSetViewTextTable.set(new TextT('TABLE.PROGRAM-SET.LIST-IS-DOWNLOAD'));
        } else {
          this.resetTableProgramSet('TABLE.PROGRAM-SET.LIST-IS-EMPTY');
        }
      });
  }
  //изменение поискового объекта для комплектов УП
  changeProgramSetSearch(part: Partial<CncProgramSetSearch>) {
    const updateProgramSetSearch = {...this.programSetSearch(), ...part};
    this.programSetSearch.set(updateProgramSetSearch);
  }
  //сброс найденных комплектов УП
  resetTableProgramSet(keyForTextTable: string) {
    this.programSetViewList.set([]);
    this.programSetViewTotalFounded.set(0);
    this.programSetViewTextTable.set(new TextT(keyForTextTable));
    this.selectedProgramSetView.set(null);
  }
  //сброс фильтров и обновление таблицы
  resetAndReloadProgramSetTable() {
    this.programSetSearch.set(new CncProgramSetSearch());
  }
}
