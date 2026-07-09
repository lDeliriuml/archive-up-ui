import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  output,
  Signal,
  signal,
} from '@angular/core';
import {
  NgbAccordionBody,
  NgbAccordionButton,
  NgbAccordionCollapse,
  NgbAccordionDirective,
  NgbAccordionHeader,
  NgbAccordionItem,
  NgbTooltip
} from '@ng-bootstrap/ng-bootstrap';
import {UserService} from '../../../data/service/store/user.service';
import {MachineService} from '../../../data/service/store/machine.service';
import {distinctUntilChanged, startWith} from 'rxjs';
import {CncProgramSetSearch} from '../../../data/model/search/cnc-program-set-search';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {TranslatePipe} from '@ngx-translate/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NumberInput} from '../../../shared/view/components/number-input/number-input';
import {TextInput} from '../../../shared/view/components/text-input/text-input';
import {
  DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  SharedChecker
} from '../../../shared/shared-constant.config';
import {MachineStore} from '../../../data/model/store/machine/machine-store';
import {SelectSearch} from '../../../shared/view/components/select-search/select-search';
import {ABase} from '../../../shared/model/dto/a-base';
import {NgTemplateOutlet} from '@angular/common';
import {EventsService} from '../../../data/service/events.service';
import {RoleStore} from '../../../shared/auth/model/store/role-store';
import {ROLE_UNDEFINED, UserRoleAppEnum} from '../../../shared/auth/auth.config';
import {DepartmentStore} from '../../../data/model/store/department/department-store';
import {DepartmentService} from '../../../data/service/store/department.service';
import {UserSearch} from '../../../data/model/search/user-search';
import {UserViewStore} from '../../../data/model/store/user/user-view-store';

enum FgProgramSetSearchEnum {
  ID = 'id',
  IZDELIE = 'izdelie',
  OBOZNDSE = 'oboznDse',
  NAIMDSE = 'naimDse',
  OBOZNOSN = 'oboznOsn',
  NAIMOSN = 'naimOsn',
  OBOZNTP = 'oboznTp',
  NOMOPER = 'nomOper',
  OBOZNDSEOROSN = 'oboznDseOrOsn',
  NAIMDSEOROSN = 'naimDseOrOsn',
  ZAKAZ = 'zakaz',
  KODZATRAT = 'kodZatrat',
  MACHINEID = 'machineId',
  MACHINEOBOZN = 'machineObozn',
  DEPARTMENTID = 'departmentId',
  DEPARTMENTNAME = 'departmentName',
  DESCRIPTION = 'description',
  STATUS = 'status',
  JOURNALENTRYID = 'journalEntryId',
  RAZRABID = 'razrabId',
  RAZRABNAME = 'razrabName',
  FILENAME = 'fileName'
}

@Component({
  selector: 'app-filter-for-set',
  imports: [
    NgbAccordionBody,
    NgbAccordionButton,
    NgbAccordionCollapse,
    NgbAccordionDirective,
    NgbAccordionHeader,
    NgbAccordionItem,
    TranslatePipe,
    ReactiveFormsModule,
    NumberInput,
    TextInput,
    SelectSearch,
    NgTemplateOutlet,
    NgbTooltip
  ],
  templateUrl: './filter-for-set.component.html',
  styleUrl: './filter-for-set.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class FilterForSet {
  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  readonly FgProgramSetSearchEnum = FgProgramSetSearchEnum;

  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly eService = inject(EventsService);
  private readonly userService = inject(UserService);
  private readonly machineService = inject(MachineService);
  private readonly departmentService = inject(DepartmentService);

  readonly programSetSearch = input<CncProgramSetSearch>(new CncProgramSetSearch());
  readonly programSetSearchChange = output<Partial<CncProgramSetSearch>>();

  readonly currentRole = signal<RoleStore>(ROLE_UNDEFINED);
  readonly isOperator = computed(() => this.currentRole().name === UserRoleAppEnum.OPERATOR);
  readonly uniqId = signal<string>(crypto.randomUUID());
  protected readonly tooltipIsHide = signal(false);
  readonly razrabList = signal<UserViewStore[]>([]);
  readonly machineList = signal<MachineStore[]>([]);
  readonly departmentList = signal<DepartmentStore[]>([]);
  readonly filterIsActive = computed(() => {
    const fgValueList = this.fgValueListSignal();
    return Object.values(fgValueList).some(value => !SharedChecker.isEmpty(value))});

  fgProgramSetSearch!: FormGroup;
  fgValueListSignal!: Signal<Partial<CncProgramSetSearch>>;
  fcMachineId!: FormControl;
  fcMachineIdSignal!: Signal<number>;

  constructor() {
    this.subCurrentRole();
    this.subTooltipState();
    this.initCreateComponent();
    effect(() => {
      const isOperator = this.isOperator();
      if (isOperator) {
        this.userService.getCurrentUser()
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(currentUser => {
            if (!currentUser) {
              this.machineList.set([]);
              return;
            }
            const mm800 = new MachineStore();
            mm800.id = 19;
            mm800.sprOborudId = 293;
            mm800.name = 'Вертикально-фрезерный станок с ЧПУ';
            mm800.designation = 'MM-800';
            mm800.fullName = `${mm800.name} "${mm800.designation}"`;
            const trulasercell7020 = new MachineStore();
            trulasercell7020.id = 1;
            trulasercell7020.sprOborudId = 295;
            trulasercell7020.name = 'Лазерный обрабатывающий центр';
            trulasercell7020.designation = 'TRULASERCELL 7020';
            trulasercell7020.fullName = `${trulasercell7020.name} "${trulasercell7020.designation}"`;
            this.machineList.set([mm800, trulasercell7020]);

            // this.machineList.set(currentUser.availableMachines ?? []);
          });
      } else {
        this.machineService.findAll()
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(machineList => {
            this.machineList.set(machineList);
          });
      }
    });
    effect(() => {
      const programSetSearch = this.programSetSearch();
      this.initFgProgramSetSearch(programSetSearch);
      this.initFcMachineId(programSetSearch);
    });
    effect(() => {
      const fgValueList = this.fgValueListSignal();
      const fcMachineId = this.fcMachineIdSignal();
      this.programSetSearchChange.emit({...fgValueList, machineId: fcMachineId});
    });
  }
  //подписка на получение текущей роли
  subCurrentRole() {
    this.eService.getCurrentRole()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(currentRole => {
        if (currentRole) {
          this.currentRole.set(currentRole);
        }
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
    this.createFgProgramSetSearch();
    this.createFcMachineId();
    this.initUserDepartmentList();
  }
  //создаем форм-группу
  createFgProgramSetSearch() {
    //формируем форм-группу
    this.fgProgramSetSearch = this.formBuilder.group({
      id: [], journalEntryId: [], izdelie: [], zakaz: [], kodZatrat: [],
      oboznDse: [], naimDse: [], oboznOsn: [], naimOsn: [],
      naimDseOrOsn: [], oboznDseOrOsn: [], oboznTp: [], nomOper: [],
      razrabId: [], departmentId: [], fileName: []
    });

    this.fgValueListSignal = toSignal(
      this.fgProgramSetSearch.valueChanges
        .pipe(
          distinctUntilChanged((prev, curr) =>
            JSON.stringify(prev) === JSON.stringify(curr)),
          startWith(this.fgProgramSetSearch.value)),
      {initialValue: this.fgProgramSetSearch.value}
    );
  }
  //создаем форм-контрол
  createFcMachineId() {
    //формируем форм-группу
    this.fcMachineId = new FormControl(null);
    //подписываемся на изменение форм-контрола и превращаем это в сигнал
    this.fcMachineIdSignal = toSignal(
      this.fcMachineId.valueChanges
        .pipe(
          distinctUntilChanged((prev, curr) => prev === curr),
          startWith(this.fcMachineId.value)),
      {initialValue: this.fcMachineId.value}
    );
  }
  //инициализация списков
  initUserDepartmentList() {
    const userSearch = new UserSearch();
    userSearch.developer = true;
    this.userService.searchView(userSearch)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(userList => {
        this.razrabList.set(userList);
      });
    this.departmentService.findAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(departmentList => {
        this.departmentList.set(departmentList);
      });
  }
  //установка в форм-группу начальных значений
  initFgProgramSetSearch(programSetSearch: CncProgramSetSearch) {
    const filterIsEqual = SharedChecker.isEqualForFilter(this.fgProgramSetSearch.value, programSetSearch);
    if (!filterIsEqual) {
      this.fgProgramSetSearch.patchValue(programSetSearch);
    }
  }
  //установка в форм-группу начальных значений
  initFcMachineId(programSetSearch: CncProgramSetSearch) {
    this.fcMachineId.setValue(programSetSearch.machineId);
  }
  //очищаем форм-группу
  resetFg() {
    this.fgProgramSetSearch.reset();
  }
  //установка значения форм-контрола в форм-группе
  setFcValue(fcName: FgProgramSetSearchEnum, fcValue: any) {
    this.fgProgramSetSearch.get(fcName)?.setValue(fcValue);
  }
  //получение значения форм-контрола из форм-группы
  getFcValue(fcName: FgProgramSetSearchEnum) {
    return this.fgProgramSetSearch.get(fcName)?.value ?? null;
  }
  //установка значения в форм-контрол (значение должно взяться из списка)
  setFcValueFromList<D extends ABase>(fcName: FgProgramSetSearchEnum, valueFromList: D | string | number | null,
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
  getFcValueFromList<D extends ABase>(fcName: FgProgramSetSearchEnum, itemList: D[] | string[] | number[]) {
    const fcValue = this.getFcValue(fcName);
    if (itemList.length > 0 && SharedChecker.isObject(itemList[0])) {
      return (itemList as D[]).find(item => item.id === fcValue) ?? null;
    }
    return itemList.find(item => item === fcValue) ?? null;
  }
  //получение значения required у форм-контрола
  getFcRequired(fcName: FgProgramSetSearchEnum) {
    return this.fgProgramSetSearch.get(fcName)?.hasValidator(Validators.required) ?? false;
  }
  //получение значения станка из форм-контрола
  getMachine() {
    return this.machineList().find(item => item.id === this.fcMachineId.value) ?? null;
  }
  //установка значения станка в форм-контрол
  setMachine<D extends ABase>(valueFromList: D | string | number | null) {
    if (!valueFromList) {
      this.fcMachineId.setValue(null);
      return;
    }
    const machineId = this.machineList().find(item => item.id === (valueFromList as D).id)?.id ?? null;
    this.fcMachineId.setValue(machineId);
  }
}
