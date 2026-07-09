import {
  ChangeDetectionStrategy,
  Component, computed,
  DestroyRef,
  effect,
  inject,
  input,
  output,
  Signal,
  signal
} from '@angular/core';
import {
  NgbAccordionBody,
  NgbAccordionButton, NgbAccordionCollapse,
  NgbAccordionDirective,
  NgbAccordionHeader,
  NgbAccordionItem, NgbTooltip
} from '@ng-bootstrap/ng-bootstrap';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CncProgramSearch} from '../../../data/model/search/cnc-program-search';
import {debounceTime, distinctUntilChanged, startWith} from 'rxjs';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {
  DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  DELAY_TIME_SEARCH,
  SharedChecker
} from '../../../shared/shared-constant.config';
import {NumberInput} from '../../../shared/view/components/number-input/number-input';
import {TextInput} from '../../../shared/view/components/text-input/text-input';
import {TranslatePipe} from '@ngx-translate/core';
import {EventsService} from '../../../data/service/events.service';

enum FgProgramSearchEnum {
  ID = 'id',
  PROGRAMNAME = 'programName',
  FILEID = 'fileId',
  FILENAME = 'fileName',
  DEVELOPMENTDATEFROM = 'developmentDateFrom',
  DEVELOPMENTDATETO = 'developmentDateTo',
  APPROVEMENTDATEFROM = 'approvementDateFrom',
  APPROVEMENTDATETO = 'approvementDateTo'
}

@Component({
  selector: 'app-filter-for-up',
  imports: [
    NgbAccordionDirective,
    NgbAccordionItem,
    NgbAccordionHeader,
    NgbAccordionButton,
    NgbAccordionCollapse,
    NgbAccordionBody,
    FormsModule,
    NumberInput,
    TextInput,
    TranslatePipe,
    NgbTooltip,
    ReactiveFormsModule
  ],
  templateUrl: './filter-for-up.html',
  styleUrl: './filter-for-up.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterForUp {
  private readonly destroyRef = inject(DestroyRef);
  private readonly eService = inject(EventsService);
  private readonly formBuilder = inject(FormBuilder);

  readonly programSearch = input<CncProgramSearch>(new CncProgramSearch());
  readonly programSearchChange = output<Partial<CncProgramSearch>>();

  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  readonly FgProgramSearchEnum = FgProgramSearchEnum;
  readonly uniqId = signal<string>(crypto.randomUUID());
  protected readonly tooltipIsHide = signal(false);

  fgProgramSearch!: FormGroup;
  fgValueListSignal!: Signal<Partial<CncProgramSearch>>;
  filterIsActive!: Signal<unknown>;

  constructor() {
    this.subTooltipState();
    this.initCreateComponent();
    effect(() => {
      const programSearch = this.programSearch();
      if (programSearch) this.initFgProgramSearch(programSearch);
    });
    effect(() => {
      const fgValueList = this.fgValueListSignal();
      this.programSearchChange.emit(fgValueList);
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
    this.createFgProgramSearch();
  }
  //создаем форм-группу
  createFgProgramSearch() {
    //формируем форм-группу
    this.fgProgramSearch = this.formBuilder.group({
      id: [], programName: [], fileName: [], fileId: [],
      developmentDateFrom: [], developmentDateTo: [],
      approvementDateFrom: [], approvementDateTo: []
    });

    //подписываемся на любое изменение значений в форм-группе
    const fgValueList$ = this.fgProgramSearch.valueChanges
      .pipe(debounceTime(DELAY_TIME_SEARCH),
        distinctUntilChanged((prev, curr) =>
          JSON.stringify(prev) === JSON.stringify(curr)),
        startWith(this.fgProgramSearch.value));

    //делаем из подписки сигнал
    this.fgValueListSignal = toSignal(fgValueList$, {
      initialValue: this.fgProgramSearch.value});

    //на основе сигнала fgValueListSignal делаем проверку установки фильтра
    this.filterIsActive = computed(() => {
      const fgValueList = this.fgValueListSignal();
      return Object.values(fgValueList).some(value =>
        !SharedChecker.isNull(value) &&
        !SharedChecker.isUndefined(value) &&
        !SharedChecker.isEmptyString(value) &&
        !SharedChecker.isEmptyArray(value))});
  }
  //установка в форм-группу начальных значений
  initFgProgramSearch(programSearch: CncProgramSearch) {
    const filterIsEqual = SharedChecker.isEqualForFilter(this.fgProgramSearch.value, programSearch);
    if (!filterIsEqual) {
      this.fgProgramSearch.patchValue(programSearch);
    }
  }
  //очищаем форм-группу
  resetFg() {
    this.fgProgramSearch.reset();
  }
  //установка значения форм-контрола (значение как есть)
  setFcValue(fcName: FgProgramSearchEnum, fcValue: any) {
    this.fgProgramSearch.get(fcName)?.setValue(fcValue);
  }
  //получение значения из форм-группы
  getFcValue(fcName: FgProgramSearchEnum) {
    return this.fgProgramSearch.get(fcName)?.value ?? null;
  }
}
