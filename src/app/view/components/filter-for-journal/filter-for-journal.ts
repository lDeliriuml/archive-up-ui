import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef, effect,
  inject,
  input,
  output,
  Signal,
  signal, untracked
} from '@angular/core';
import {CncProgramJournalSearch} from '../../../data/model/search/cnc-program-journal-search';
import {
  DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  SharedChecker
} from '../../../shared/shared-constant.config';
import {FormBuilder, FormGroup} from '@angular/forms';
import {NumberInput} from '../../../shared/view/components/number-input/number-input';
import {TextInput} from '../../../shared/view/components/text-input/text-input';
import {
  NgbAccordionBody,
  NgbAccordionButton,
  NgbAccordionCollapse,
  NgbAccordionDirective,
  NgbAccordionHeader,
  NgbAccordionItem, NgbTooltip
} from '@ng-bootstrap/ng-bootstrap';
import {TranslatePipe} from '@ngx-translate/core';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {distinctUntilChanged, startWith} from 'rxjs';
import {NgTemplateOutlet} from '@angular/common';
import {CncProgramJournalStateService} from '../../../data/service/store/cnc-program-journal-state.service';
import {
  CncProgramJournalStateStore
} from '../../../data/model/store/cnc-program-journal-state/cnc-program-journal-state-store';
import {SelectSearch} from '../../../shared/view/components/select-search/select-search';
import {ABase} from '../../../shared/model/dto/a-base';
import {UserStore} from '../../../data/model/store/user/user-store';
import {UserService} from '../../../data/service/store/user.service';
import {UserSearch} from '../../../data/model/search/user-search';
import {UserDTO} from '../../../data/model/dto/user/user-dto';
import {EventsService} from '../../../data/service/events.service';

enum FgProgramJournalSearchEnum {
  ID = 'id',
  STATEID = 'stateId',
  RAZRABID = 'razrabId',
  YEAR = 'year',
  SROCHNOST = 'srochnost',
  DATEPOST = 'datePost',
  DATEKON = 'dateKon',
  DATEREG = 'dateReg',
  SROKUPPLAN = 'srokUpPlan',
  DATEVIP = 'dateVip',
  GOS = 'gos',
  IZDELIE = 'izdelie',
  OBOZNDSE = 'oboznDse',
  NAIMDSE = 'naimDse',
  OBOZNOSN = 'oboznOsn',
  NAIMOSN = 'naimOsn',
  OBOZNTP = 'oboznTp',
  NOMOPER = 'nomOper',
  ZAKAZ = 'zakaz',
  KODZATRAT = 'kodZatrat',
  MACHINEID = 'machineId',
  NPP = 'nPp'
}
/*
Фильтрация по умолчанию
Пользователь – задания пользователя
Состояние задания в ЖУП – показывать задания в любом статусе, кроме статуса «готова».
Возможность включить отображение заданий любого пользователя отдела
Фильтрация по любому столбцу.
Основные используемые – Шифр ДСЕ, Шифр оснастки, Номер ТП, номер операции
Поиск по имени файла УП – выдача входит в комплект такой то
*/
@Component({
  selector: 'app-filter-for-journal',
  imports: [
    NumberInput,
    TextInput,
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionCollapse,
    NgbAccordionButton,
    TranslatePipe,
    NgbTooltip,
    NgbAccordionBody,
    NgTemplateOutlet,
    SelectSearch
  ],
  templateUrl: './filter-for-journal.html',
  styleUrl: './filter-for-journal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterForJournal {
  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  readonly FgProgramJournalSearchEnum = FgProgramJournalSearchEnum;

  private readonly destroyRef = inject(DestroyRef);
  private readonly eService = inject(EventsService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly jStateService = inject(CncProgramJournalStateService);
  private readonly userService = inject(UserService);

  readonly programJournalSearch = input<CncProgramJournalSearch>(new CncProgramJournalSearch());
  readonly programJournalSearchChange = output<Partial<CncProgramJournalSearch>>();

  readonly uniqId = signal<string>(crypto.randomUUID());
  protected readonly tooltipIsHide = signal(false);
  readonly stateList = signal<CncProgramJournalStateStore[]>([]);
  readonly razrabList = signal<UserStore[]>([]);
  readonly filterIsActive = computed(() => {
    const fgValueList = this.fgValueListSignal();
    return Object.values(fgValueList).some(value => !SharedChecker.isEmpty(value))});

  fgProgramJournalSearch!: FormGroup;
  fgValueListSignal!: Signal<Partial<CncProgramJournalSearch>>;

  constructor() {
    this.subTooltipState();
    this.initCreateComponent();
    effect(() => {
      const pJournalSearch = this.programJournalSearch();
      untracked(() => {
        const razrabId = this.razrabList().find(razrab => razrab.apUserId === pJournalSearch.razrabId)?.id ?? undefined;
        this.initFgProgramJournalSearch({...pJournalSearch, razrabId: razrabId});
      });
    });
    effect(() => {
      const fgValueList = this.fgValueListSignal();
      untracked(() => {
          const apUserId = this.razrabList().find(razrab => razrab.id === fgValueList.razrabId)?.apUserId ?? undefined;
          this.programJournalSearchChange.emit({...fgValueList, razrabId: apUserId});
      });
    });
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
  //начальная инициализация
  initCreateComponent() {
    this.createFgProgramJournalSearch();
    this.initAllList();
  }
  //создаем форм-группу
  createFgProgramJournalSearch() {
    //формируем форм-группу
    this.fgProgramJournalSearch = this.formBuilder.group({
      id: [],
      stateId: [],
      razrabId: [],
      oboznDse: [],
      oboznOsn: [],
      oboznTp: [],
      nomOper: []
    });

    this.fgValueListSignal = toSignal(
      this.fgProgramJournalSearch.valueChanges
        .pipe(
          distinctUntilChanged((prev, curr) =>
            JSON.stringify(prev) === JSON.stringify(curr)),
          startWith(this.fgProgramJournalSearch.value)),
      {initialValue: this.fgProgramJournalSearch.value}
    );
  }
  //инициализация списков
  initAllList() {
    this.jStateService.findAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(stateList => {
        this.stateList.set(stateList);
      });
    const userSearch = new UserSearch();
    userSearch.developer = true;
    this.userService.searchView(userSearch)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(razrabList => {
        this.razrabList.set(razrabList);
      });
  }
  //установка в форм-группу начальных значений
  initFgProgramJournalSearch(programJournalSearch: CncProgramJournalSearch) {
    const partPJSearch = Object.assign(this.fgProgramJournalSearch.value, Object.fromEntries(
      Object.entries(programJournalSearch).filter(([key]) => key in this.fgProgramJournalSearch.value)
    ));
    const filterIsEqual = SharedChecker.isEqualForFilter(this.fgProgramJournalSearch.value, partPJSearch);
    if (!filterIsEqual) {
      this.fgProgramJournalSearch.patchValue(programJournalSearch);
    }
  }
  //очищаем форм-группу
  resetFg() {
    this.fgProgramJournalSearch.reset();
  }
  //установка значения форм-контрола в форм-группе
  setFcValue(fcName: FgProgramJournalSearchEnum, fcValue: any) {
    this.fgProgramJournalSearch.get(fcName)?.setValue(fcValue);
  }
  //получение значения форм-контрола из форм-группы
  getFcValue(fcName: FgProgramJournalSearchEnum) {
    return this.fgProgramJournalSearch.get(fcName)?.value ?? null;
  }
  //установка значения в форм-контрол (значение должно взяться из списка)
  setFcValueFromList<D extends ABase>(fcName: FgProgramJournalSearchEnum, valueFromList: D | string | number | null,
                                      itemList: D[] | string[] | number[]) {
    if (!valueFromList) {
      this.setFcValue(fcName, null);
      return;
    }
    let fcValue: D | string | number | null;
    if (SharedChecker.isObject(valueFromList)) {
      fcValue = (itemList as D[]).find(item => item.id === (valueFromList as D).id)?.id ?? null;
    } else {
      fcValue = itemList.find(item => item === valueFromList) ?? null;
    }
    this.setFcValue(fcName, fcValue);
  }
  //получение значения из форм-группы и поиск этого элемента в списке
  getFcValueFromList<D extends ABase>(fcName: FgProgramJournalSearchEnum, itemList: D[] | string[] | number[]) {
    const fcValue = this.getFcValue(fcName);
    if (itemList.length > 0 && SharedChecker.isObject(itemList[0])) {
      return (itemList as D[]).find(item => item.id === fcValue) ?? null;
    }
    return itemList.find(item => item === fcValue) ?? null;
  }
}
