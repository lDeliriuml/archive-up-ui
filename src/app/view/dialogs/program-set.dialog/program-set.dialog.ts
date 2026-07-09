import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnInit,
  Signal,
  signal
} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {DialogModeEnum, DialogResultEnum} from '../../../shared/open-dialog/dialog.config';
import {CncProgramSetStore} from '../../../data/model/store/cnc-program-set/cnc-program-set-store';
import {UserStore} from '../../../data/model/store/user/user-store';
import {MachineStore} from '../../../data/model/store/machine/machine-store';
import {DepartmentStore} from '../../../data/model/store/department/department-store';
import {UserService} from '../../../data/service/store/user.service';
import {MachineService} from '../../../data/service/store/machine.service';
import {DepartmentService} from '../../../data/service/store/department.service';
import {distinctUntilChanged, forkJoin, map, of, switchMap} from 'rxjs';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {FileUpExtendEnum} from '../../../app-constant.config';
import {NumberInput} from '../../../shared/view/components/number-input/number-input';
import {TextInput} from '../../../shared/view/components/text-input/text-input';
import {NgTemplateOutlet} from '@angular/common';
import {TranslatePipe} from '@ngx-translate/core';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {DialogResultStore} from '../../../shared/open-dialog/model/store/dialog-result-store';
import {SelectSearch} from '../../../shared/view/components/select-search/select-search';
import {SelectFiles} from '../../../shared/view/components/select-files/select-files';
import {LIST_IS_EMPTY, TABLE_SIZE} from '../../../shared/view/components/table/table.config';
import {
  CncProgramJournalViewStore
} from '../../../data/model/store/cnc-program-journal/cnc-program-journal-view-store';
import {TextT} from '../../../shared/translate/translate.config';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {EmptyInputEnum, SharedChecker} from '../../../shared/shared-constant.config';
import {Table} from '../../../shared/view/components/table/table/table';
import {CncProgramSetCreateStore} from '../../../data/model/store/cnc-program-set-create-store';
import {CncProgramSetService} from '../../../data/service/store/cnc-program-set.service';
import {
  CNC_PROGRAM_VIEW_FIELD_LIST,
  CNC_PROGRAM_VIEW_OPER_TEH_CARD_FIELD_LIST,
  CncProgramViewStore
} from '../../../data/model/store/cnc-program/cnc-program-view-store';
import {SharedDialogsService} from '../../../shared/open-dialog/shared-dialogs.service';
import {SharedFileService} from '../../../shared/service/shared-file.service';
import {SelectDate} from '../../../shared/view/components/select-date/select-date';
import {AuthAccessDirective} from '../../../shared/auth/auth-access.directive';
import {ROLE_UNDEFINED, UserRoleAppEnum} from '../../../shared/auth/auth.config';
import {RoleStore} from '../../../shared/auth/model/store/role-store';
import {EventsService} from '../../../data/service/events.service';
import {StatusEnum} from '../../../data/model/dto/dto.config';
import {IBase} from '../../../shared/model/dto/i-base';
import {ProgramJournal} from '../../components/program-journal/program-journal';

enum FgProgramSetEnum {
  ID = 'id',
  IZDELIE = 'izdelie',
  OBOZNDSE = 'oboznDse',
  NAIMDSE = 'naimDse',
  OBOZNOSN = 'oboznOsn',
  NAIMOSN = 'naimOsn',
  OBOZNTP = 'oboznTp',
  NOMOPER = 'nomOper',
  ZAKAZ = 'zakaz',
  KODZATRAT = 'kodZatrat',
  MACHINE = 'machine',
  DEPARTMENT = 'department',
  DESCRIPTION = 'description',
  CREATEDAT = 'createdAt',
  MODIFIEDAT = 'modifiedAt',
  VERSIONNUMBER = 'versionNumber',
  STATUS = 'status',
  JOURNALENTRYID = 'journalEntryId',
  RAZRAB = 'razrab',
  PROGRAMS = 'programs'
}

@Component({
  selector: 'app-program-set.dialog',
  imports: [
    NumberInput,
    TextInput,
    ReactiveFormsModule,
    NgTemplateOutlet,
    TranslatePipe,
    SelectSearch,
    SelectFiles,
    Table,
    SelectDate,
    AuthAccessDirective,
    ProgramJournal
  ],
  templateUrl: './program-set.dialog.html',
  styleUrl: './program-set.dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgramSetDialog implements OnInit {
  //то, что передается из компонента при вызове диалогового окна
  dialogMode = DialogModeEnum.VIEW;
  programSet: CncProgramSetStore | null = null;
  //enum и константы
  protected readonly FgProgramSetEnum = FgProgramSetEnum;
  protected readonly DialogModeEnum = DialogModeEnum;
  protected readonly FileUpExtendEnum = FileUpExtendEnum;
  protected readonly EmptyInputEnum = EmptyInputEnum;
  protected readonly UserRoleAppEnum = UserRoleAppEnum;
  //сервисы
  private readonly unsubscribeAfterDestroy = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly nService = inject(NotificationService);
  private readonly eService = inject(EventsService);
  private readonly sdService = inject(SharedDialogsService);
  private readonly sfService = inject(SharedFileService);
  private readonly activeModal = inject(NgbActiveModal);
  private readonly userService = inject(UserService);
  private readonly machineService = inject(MachineService);
  private readonly departmentService = inject(DepartmentService);
  private readonly programSetService = inject(CncProgramSetService);
  //сигналы и остальное
  readonly uniqId = signal<string>(crypto.randomUUID());
  readonly userList = signal<UserStore[]>([]);
  readonly machineList = signal<MachineStore[]>([]);
  readonly departmentList = signal<DepartmentStore[]>([]);
  readonly statusList = signal<StatusEnum[]>([]);

  readonly currentRole = signal<RoleStore>(ROLE_UNDEFINED);
  readonly inProgress = signal(false);

  readonly selectedProgramJournalView = signal<CncProgramJournalViewStore | null>(null);
  readonly programJournalTableIsShow = computed(() => [DialogModeEnum.CREATE, DialogModeEnum.ADD, DialogModeEnum.COPY].includes(this.dialogMode));

  readonly programTextTable = signal<TextT | string>(new TextT(LIST_IS_EMPTY));
  readonly programFieldList = signal<string[]>(CNC_PROGRAM_VIEW_FIELD_LIST);
  readonly programList = signal<CncProgramViewStore[]>([]);
  readonly programTableIsShow = computed(() => [DialogModeEnum.VIEW, DialogModeEnum.DOWNLOAD, DialogModeEnum.DELETE].includes(this.dialogMode));

  fgProgramSet!: FormGroup;
  isChangeFgProgramSet!: Signal<any>;

  constructor() {
    this._getCurrentRole();
    this.createFgProgramSet();
    this.initFindAllLists();
    effect(() => {
      const programTableIsShow = this.programTableIsShow();
      if (programTableIsShow) {
        this.initProgramTable();
      }
    });
    //обновление сигнала выбранного задания ЖУП
    effect(() => {
      const selectedPJV = this.selectedProgramJournalView();
      if (selectedPJV) {
        const updateFG = {... new CncProgramSetStore(), ...selectedPJV};
        updateFG.id = undefined;
        updateFG.journalEntryId = selectedPJV.id;
        updateFG.razrab = this.userList().find(user => user.apUserId === selectedPJV.razrabId);
        updateFG.machine = this.machineList().find(machine => machine.sprOborudId === selectedPJV.machineId);
        this.fgProgramSet.patchValue(updateFG);
      } else {
        if ([DialogModeEnum.ADD, DialogModeEnum.CREATE].includes(this.dialogMode)) {
          this.fgProgramSet.reset();//todo сброс форм-группы, если мы сняли выбор с задания (но может быть это и не надо)
        }
      }
    });
  }
  ngOnInit() {
    this.initFgProgramSet();//выполнять после создания компонента, т.к. иначе programSet всегда будет null
  }
  //подписка на получение текущей роли
  _getCurrentRole() {
    this.eService.getCurrentRole()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(currentRole => {
        if (!currentRole)
          return;

        this.currentRole.set(currentRole);
        this.initTableFieldList();
      });
  }
  //инициализация нужных столбцов таблицы
  initTableFieldList() {
    switch (this.currentRole().name) {
      case UserRoleAppEnum.OMIRUP:
      case UserRoleAppEnum.OPERATOR:
        this.programFieldList.set(CNC_PROGRAM_VIEW_OPER_TEH_CARD_FIELD_LIST);
        break;
      default:
        this.programFieldList.set(CNC_PROGRAM_VIEW_FIELD_LIST);
    }
  }
  //создаем форм-группу
  createFgProgramSet() {
    //формируем форм-группу
    this.fgProgramSet = this.formBuilder.group({
      id: [{value: null, disabled: true}],
      izdelie: [null],
      oboznDse: [null, Validators.required],
      naimDse: [null],
      oboznOsn: [null, Validators.required],
      naimOsn: [null],
      oboznTp: [null, Validators.required],
      nomOper: [null, Validators.required],
      zakaz: [null],
      kodZatrat: [null],
      machine: [null, Validators.required],
      department: [null, Validators.required],
      description: [null],
      createdAt: [{value: null, disabled: true}],
      modifiedAt: [{value: null, disabled: true}],
      versionNumber: [{value: null, disabled: true}],
      status: [{value: null, disabled: true}],
      journalEntryId: [{value: null, disabled: true}],
      razrab: [null, Validators.required],
      programs: [null, Validators.required]
    });

    this.isChangeFgProgramSet = toSignal(this.fgProgramSet.valueChanges
        .pipe(
          map( currentValue=> {
            const enabledControls = Object.keys(this.fgProgramSet.controls)
              .filter(key => this.fgProgramSet.get(key)?.enabled);
            return enabledControls.some(key => ({... this.programSet}[key]) !== currentValue[key]);
          }),
          distinctUntilChanged()
        ),
      {initialValue: false});
  }
  //инициализация списков
  initFindAllLists() {
    forkJoin({userList: this.userService.findAll(),
      machineList: this.machineService.findAll(),
      departmentList: this.departmentService.findAll()})
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(({userList, machineList, departmentList}) => {
        this.userList.set(userList);
        this.machineList.set(machineList);
        this.departmentList.set(departmentList);
      });
    this.statusList.set(Object.values(StatusEnum));
  }
  //инициализация данных для таблицы УП
  initProgramTable() {
    const programList = this.programSet?.programs;
    if (programList) {
      this.programList.set(programList);
    } else {
      this.programList.set([]);
      this.programTextTable.set(new TextT('TABLE.PROGRAM.LIST-NOT-SEARCH'));
    }
  }
  //начальная инициализация форм-группы
  initFgProgramSet() {
    switch (this.dialogMode) {
      case DialogModeEnum.ADD:
      case DialogModeEnum.CREATE:
        break;
      case DialogModeEnum.COPY:
        if (SharedChecker.isNull(this.programSet)) {
          this.resetAndBlockFg();
          break;
        }
        this.fgProgramSet.patchValue(this.programSet);
        this.fgProgramSet.get(FgProgramSetEnum.ID)?.setValue(null);
        this.fgProgramSet.get(FgProgramSetEnum.JOURNALENTRYID)?.setValue(null);
        this.fgProgramSet.get(FgProgramSetEnum.VERSIONNUMBER)?.setValue(null);
        this.fgProgramSet.get(FgProgramSetEnum.MODIFIEDAT)?.setValue(null);
        this.fgProgramSet.get(FgProgramSetEnum.CREATEDAT)?.setValue(null);
        this.fgProgramSet.get(FgProgramSetEnum.PROGRAMS)?.setValue(null);
        break;
      case DialogModeEnum.EDIT:
        if (SharedChecker.isNull(this.programSet)) {
          this.resetAndBlockFg();
          break;
        }
        this.fgProgramSet.patchValue(this.programSet);
        if ([UserRoleAppEnum.OMIRUP, UserRoleAppEnum.OPERATOR].includes(this.currentRole()?.name ?? UserRoleAppEnum.NONE)) {
          this.fgProgramSet.disable();
          this.fgProgramSet.get(FgProgramSetEnum.DESCRIPTION)?.enable();
        }
        break;
      case DialogModeEnum.DELETE:
      case DialogModeEnum.DOWNLOAD:
      case DialogModeEnum.VIEW:
      default:
        if (SharedChecker.isNull(this.programSet)) {
          this.resetAndBlockFg();
          break;
        }
        this.fgProgramSet.patchValue(this.programSet);
        this.fgProgramSet.disable();
    }
  }
  //сброс и блокировка форм-группы
  resetAndBlockFg() {
    this.fgProgramSet.reset();
    this.fgProgramSet.disable();
    this.nService.showNegative(new TextT('DIALOG.PROGRAM-SET.IS-EMPTY'));
  }
  //получить нужную надпись для поля выбора файлов
  getTKeyForSelectedFile() {
    if ([DialogModeEnum.ADD, DialogModeEnum.CREATE, DialogModeEnum.COPY, DialogModeEnum.EDIT].includes(this.dialogMode))
      return FgProgramSetEnum.PROGRAMS + '-AND-CERTIFICATE-FILE';
    return FgProgramSetEnum.PROGRAMS;
  }
  //получение значения форм-контрола из форм-группы
  getFcValue(fcName: FgProgramSetEnum) {
    return this.fgProgramSet.get(fcName)?.value ?? null;
  }
  //установка значения форм-контрола (значение как есть)
  setFcValue(fcName: FgProgramSetEnum, fcValue: any) {
    this.fgProgramSet.get(fcName)?.setValue(fcValue);
    //todo есть вариант что надо удалять № задания из ЖУП при смене чего либо
  }
  //получение значения disable у форм-контрола
  getFcDisabled(fcName: FgProgramSetEnum) {
    return this.fgProgramSet.get(fcName)?.disabled ?? false;
  }
  //получение значения required у форм-контрола
  getFcRequired(fcName: FgProgramSetEnum) {
    return this.fgProgramSet.get(fcName)?.hasValidator(Validators.required) ?? false;
  }
  //проверка списка выбранных файлов
  verifyFileList(fcName: FgProgramSetEnum, fcValue: File[] | null) {
    //проверка файлов на null и пустой массив
    if (SharedChecker.isNull(fcValue) || SharedChecker.isEmptyArray(fcValue)) {
      this.setFcValue(fcName, fcValue);
      return;
    }
    //проверяем четность выбора файлов
    if (fcValue.length % 2) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM-SET.INCORRECT-NUMBER-OF-FILES'));
      return;
    }
    //проверяем что кол-во файлов УП равно кол-ву файлов сертификатов
    const {upList, certList} = fcValue.reduce((list, file) => {
      if (file.name.endsWith(FileUpExtendEnum.MPF)) list.upList.push(file);
      if (file.name.endsWith(FileUpExtendEnum.JSON)) list.certList.push(file);
      return list;
    }, {upList: [] as File[], certList: [] as File[]});
    if (upList.length !== certList.length) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM-SET.INCORRECT-NUMBER-OF-UP-AND-CERT'));
      return;
    }
    //проверка соответствия файла УП и файла сертификата попарно
    const certMap = new Map<string, File>(certList.map(cert => [cert.name.replace(FileUpExtendEnum.JSON, '').trim(), cert]));
    const upWithoutCert = upList.map(up => up.name.replace(FileUpExtendEnum.MPF, '').trim())
      .filter(fileName => !certMap.has(fileName));
    if (upWithoutCert.length > 0) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM-SET.INCORRECT-PAIR-UP-AND-CERT'));
      this.nService.showWarning(new TextT('DIALOG.PROGRAM-SET.INCORRECT-PAIR', upWithoutCert.toString()));
      return;
    }
    //если все проверки прошли, то устанавливаем их в форм-контрол
    this.setFcValue(fcName, fcValue);
  }
  //инициализация объекта для создания/добавления комплекта
  createNewProgramSet<D extends IBase>(createObject: D) {
    Object.assign(createObject, Object.fromEntries(
      Object.entries(this.fgProgramSet.getRawValue()).filter(([key]) => key in createObject)
    ));
    return createObject;
  }
  //создание/добавление комплекта
  onAdd() {
    this.inProgress.set(true);
    const newProgramSet =  this.createNewProgramSet(new CncProgramSetCreateStore());
    const newFileList = this.fgProgramSet.get(FgProgramSetEnum.PROGRAMS)?.value ?? [];
    this.programSetService.createFD(newProgramSet, newFileList)
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(newProgramSet => {
        this.inProgress.set(false);
        if (!newProgramSet){
          return;
        }
        this.activeModal.close(new DialogResultStore(DialogResultEnum.ACCEPT, this.programSet, newProgramSet, true));
      });
  }
  //редактирование комплекта
  onClickEdit() {
    const programSetId = this.programSet?.id;
    if (!programSetId) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM-SET.NOT-PROGRAM-SET'));
      return;
    }

    this.inProgress.set(true);
    const updateProgramSet = this.createNewProgramSet(new CncProgramSetStore());
    this.programSetService.update(updateProgramSet)
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(updateProgramSet => {
        this.inProgress.set(false);
        if (!updateProgramSet) {
          return;
        }
        this.activeModal.close(new DialogResultStore(DialogResultEnum.ACCEPT, this.programSet, updateProgramSet, true));
      });
  }
  //скачивание комплекта уп или комплекта уп + сертификаты
  onClickDownload(onlyUp: boolean = false) {
    const programSetId = this.programSet?.id;
    if (!programSetId) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM-SET.NOT-PROGRAM-SET'));
      return;
    }

    this.inProgress.set(true);
    this.sdService.openConfirmPositiveDialog(
      new TextT('DIALOG.PROGRAM-SET.DOWNLOAD'),
      new TextT('DIALOG.PROGRAM-SET.DOWNLOAD-TEXT'),
      new TextT('SHARED.BUTTON.DOWNLOAD'))
      .pipe(
        switchMap((dialogResult: DialogResultStore) => {
          if (![DialogResultEnum.CONFIRM, DialogResultEnum.ACCEPT].includes(dialogResult.result)) {
            return of(new DialogResultStore(DialogResultEnum.CANCEL));
          }
          return onlyUp ? this.programSetService.downloadPrograms(programSetId) : this.programSetService.download(programSetId)
        }),
        takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(downloadResult => {
        this.inProgress.set(false);
        if (downloadResult instanceof DialogResultStore) {
          return;
        }
        const fileNameFromDownload =  this.sfService.downloadFileFromResponse(downloadResult);
        if (fileNameFromDownload) {
          this.activeModal.close(new DialogResultStore(DialogResultEnum.ACCEPT, this.programSet, null, true));
        }
      });
  }
  //удаление комплекта
  onClickDelete() {
    const programSetId = this.programSet?.id;
    if (!programSetId) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM-SET.NOT-PROGRAM-SET'));
      return;
    }

    this.inProgress.set(true);
    this.sdService.openConfirmNegativeDialog(
      new TextT('DIALOG.PROGRAM-SET.DELETE'),
      new TextT('DIALOG.PROGRAM-SET.DELETE-TEXT'),
      new TextT('SHARED.BUTTON.DELETE'))
      .pipe(
        switchMap((dialogResult: DialogResultStore) => {
          if (![DialogResultEnum.CONFIRM, DialogResultEnum.ACCEPT].includes(dialogResult.result)) {
            return of(new DialogResultStore(DialogResultEnum.CANCEL));
          }
          return this.programSetService.delete(programSetId);
        }),
        takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(deleteResult => {
        this.inProgress.set(false);
        if (deleteResult instanceof DialogResultStore) {
          return;
        }
        if (deleteResult) {
          this.activeModal.close(new DialogResultStore(DialogResultEnum.ACCEPT, this.programSet, null, true));
        }
      });
  }
  //нажали на отмену и закрыли с результатом CANCEL
  onClickCancel() {
    this.activeModal.close(new DialogResultStore(DialogResultEnum.CANCEL));
  }

  protected readonly TABLE_SIZE = TABLE_SIZE;
}
