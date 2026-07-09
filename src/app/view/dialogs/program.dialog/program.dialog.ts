import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef, effect,
  inject,
  OnInit, Signal,
  signal,
  WritableSignal
} from '@angular/core';
import {DialogModeEnum, DialogResultEnum} from '../../../shared/open-dialog/dialog.config';
import {CncProgramStore} from '../../../data/model/store/cnc-program/cnc-program-store';
import {TranslatePipe} from '@ngx-translate/core';
import {ROLE_UNDEFINED, UserRoleAppEnum} from '../../../shared/auth/auth.config';
import {DialogResultStore} from '../../../shared/open-dialog/model/store/dialog-result-store';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {SharedDialogsService} from '../../../shared/open-dialog/shared-dialogs.service';
import {AuthAccessDirective} from '../../../shared/auth/auth-access.directive';
import {TextT} from '../../../shared/translate/translate.config';
import {distinctUntilChanged, map, of, startWith, switchMap} from 'rxjs';
import {CncProgramService} from '../../../data/service/store/cnc-program.service';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {SharedFileService} from '../../../shared/service/shared-file.service';
import {EventsService} from '../../../data/service/events.service';
import {RoleStore} from '../../../shared/auth/model/store/role-store';
import {SharedChecker} from '../../../shared/shared-constant.config';
import {NumberInput} from '../../../shared/view/components/number-input/number-input';
import {TextInput} from '../../../shared/view/components/text-input/text-input';
import {SelectDate} from '../../../shared/view/components/select-date/select-date';
import {NgTemplateOutlet} from '@angular/common';

enum FgProgramEnum {
  ID = 'id',
  PROGRAMSETID = 'programSetId',
  PROGRAMNAME = 'programName',
  FILENAME = 'fileName',
  FILEID = 'fileId',
  CERTIFICATEFILENAME = 'certificateFileName',
  CERTIFICATEFILEID = 'certificateFileId',
  DESCRIPTION = 'description',
  CREATEDAT = 'createdAt',
  MODIFIEDAT = 'modifiedAt',

  VERSIONID = 'versionId',
  VERSIONNUMBER = 'versionNumber',
  PROGRAMSETVERSIONID = 'programSetVersionId',
  ORIGINALFILENAME = 'originalFileName',
  ORIGINALCERTIFICATEFILENAME = 'originalCertificateFileName',
  FILEVERSIONID = 'fileVersionId',
  CERTIFICATEFILEVERSIONID = 'certificateFileVersionId',
  DEVELOPMENTDATE = 'developmentDate',
  APPROVEMENTDATE = 'approvementDate',
  ESTIMATEDTIME = 'estimatedTime'
}

@Component({
  selector: 'app-program.dialog',
  imports: [
    TranslatePipe,
    AuthAccessDirective,
    NumberInput,
    TextInput,
    SelectDate,
    ReactiveFormsModule,
    NgTemplateOutlet
  ],
  templateUrl: './program.dialog.html',
  styleUrl: './program.dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgramDialog implements OnInit {
  //то, что передается из компонента при вызове диалогового окна
  dialogMode = DialogModeEnum.VIEW;
  program: CncProgramStore | null = null;
  //enum и константы
  protected readonly FgProgramEnum = FgProgramEnum;
  protected readonly UserRoleAppEnum = UserRoleAppEnum;
  protected readonly DialogModeEnum = DialogModeEnum;
  //сервисы
  private readonly unsubscribeAfterDestroy = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly nService = inject(NotificationService);
  private readonly eService = inject(EventsService);
  private readonly sdService = inject(SharedDialogsService);
  private readonly sfService = inject(SharedFileService);
  private readonly activeModal = inject(NgbActiveModal);
  private readonly programService = inject(CncProgramService);
  //сигналы и остальное
  readonly uniqId = signal<string>(crypto.randomUUID());

  readonly currentRole = signal<RoleStore>(ROLE_UNDEFINED);
  readonly inProgress = signal(false);

  fgProgram!: FormGroup;
  isChangeFgProgram!: Signal<any>;

  constructor() {
    this._getCurrentRole();
    this.createFgProgram();
  }
  ngOnInit() {
    this.initFgProgram();//выполнять после создания компонента, т.к. иначе program всегда будет null
  }
  //подписка на получение текущей роли
  _getCurrentRole() {
    this.eService.getCurrentRole()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(currentRole => {
        if (!currentRole)
          return;

        this.currentRole.set(currentRole);
      });
  }
  //создаем форм-группу
  createFgProgram() {
    //формируем форм-группу
    this.fgProgram = this.formBuilder.group({
      id: [{value: null, disabled: true}],
      programName: [{value: null, disabled: true}],
      fileName: [{value: null, disabled: true}],
      certificateFileName: [{value: null, disabled: true}],
      description: [null],
      createdAt: [{value: null, disabled: true}],
      modifiedAt: [{value: null, disabled: true}],
      versionNumber: [{value: null, disabled: true}],
      programSetVersionId: [{value: null, disabled: true}],
      originalFileName: [{value: null, disabled: true}],
      originalCertificateFileName: [{value: null, disabled: true}],
      fileVersionId: [{value: null, disabled: true}],
      certificateFileVersionId: [{value: null, disabled: true}],
      developmentDate: [{value: null, disabled: true}],
      approvementDate: [{value: null, disabled: true}],
      estimatedTime: [{value: null, disabled: true}]
    });
    this.isChangeFgProgram = toSignal(this.fgProgram.valueChanges
        .pipe(
          map( currentValue=> {
            const enabledControls = Object.keys(this.fgProgram.controls)
              .filter(key => this.fgProgram.get(key)?.enabled);
            return enabledControls.some(key => ({... this.program}[key]) !== currentValue[key]);
          }),
          distinctUntilChanged()
        ),
      {initialValue: false});
  }
  //начальная инициализация форм-группы
  initFgProgram() {
    switch (this.dialogMode) {
      case DialogModeEnum.ADD:
      case DialogModeEnum.CREATE:
        break;
      case DialogModeEnum.COPY:
        if (SharedChecker.isNull(this.program)) {
          this.resetAndBlockFg();
          break;
        }
        this.fgProgram.patchValue(this.program);
        this.fgProgram.get(FgProgramEnum.ID)?.setValue(null);
        //todo тут явно потом надо будет еще сделать такие поля
        this.fgProgram.get(FgProgramEnum.VERSIONNUMBER)?.setValue(null);
        this.fgProgram.get(FgProgramEnum.MODIFIEDAT)?.setValue(null);
        this.fgProgram.get(FgProgramEnum.CREATEDAT)?.setValue(null);
        break;
      case DialogModeEnum.EDIT:
        if (SharedChecker.isNull(this.program)) {
          this.resetAndBlockFg();
          break;
        }
        this.fgProgram.patchValue(this.program);
        if ([UserRoleAppEnum.OMIRUP, UserRoleAppEnum.OPERATOR].includes(this.currentRole()?.name ?? UserRoleAppEnum.NONE)) {
          this.fgProgram.disable();
          this.fgProgram.get(FgProgramEnum.DESCRIPTION)?.enable();
        }
        break;
      case DialogModeEnum.DELETE:
      case DialogModeEnum.DOWNLOAD:
      case DialogModeEnum.VIEW:
      default:
        if (SharedChecker.isNull(this.program)) {
          this.resetAndBlockFg();
          break;
        }
        this.fgProgram.patchValue(this.program);
        this.fgProgram.disable();
    }
  }
  //сброс и блокировка форм-группы
  resetAndBlockFg() {
    this.fgProgram.reset();
    this.fgProgram.disable();
    this.nService.showNegative(new TextT('DIALOG.PROGRAM.IS-EMPTY'));
  }
  //получение значения форм-контрола из форм-группы
  getFcValue(fcName: FgProgramEnum) {
    return this.fgProgram.get(fcName)?.value ?? null;
  }
  //установка значения форм-контрола (значение как есть)
  setFcValue(fcName: FgProgramEnum, fcValue: any) {
    this.fgProgram.get(fcName)?.setValue(fcValue);
  }
  //получение значения disable у форм-контрола
  getFcDisabled(fcName: FgProgramEnum) {
    return this.fgProgram.get(fcName)?.disabled ?? false;
  }
  //получение значения required у форм-контрола
  getFcRequired(fcName: FgProgramEnum) {
    return this.fgProgram.get(fcName)?.hasValidator(Validators.required) ?? false;
  }
  //скачивание уп или сертификата
  onClickDownload(onlyUp: boolean = false) {
    const program = this.program;
    if (!program?.id) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM.NOT-PROGRAM'));
      return;
    }

    this.inProgress.set(true);
    this.sdService.openConfirmPositiveDialog(
      new TextT('DIALOG.PROGRAM.DOWNLOAD'),
      new TextT('DIALOG.PROGRAM.DOWNLOAD-TEXT'),
      new TextT('SHARED.BUTTON.DOWNLOAD'))
      .pipe(
        switchMap((dialogResult: DialogResultStore) => {
          if (![DialogResultEnum.CONFIRM, DialogResultEnum.ACCEPT].includes(dialogResult.result)) {
            return of(new DialogResultStore(DialogResultEnum.CANCEL));
          }
          return onlyUp ?
              this.programService.download(program.id!, program.fileName) :
              this.programService.downloadCertificate(program.id!, program.certificateFileName)
        }),
        takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(downloadResult => {
        this.inProgress.set(false);
        if ((downloadResult instanceof DialogResultStore) || SharedChecker.isNorU(downloadResult)) {
          return;
        }
        const fileNameFromDownload =  this.sfService.downloadFileFromResponse(downloadResult);
        if (fileNameFromDownload) {
          this.activeModal.close(new DialogResultStore(DialogResultEnum.ACCEPT, this.program, null, true));
        }
      });
  }
  //создание нового объекта для редактирования
  createNewProgram() {
    const newProgram = {... this.program};
    Object.assign(newProgram, this.fgProgram.value);
    return newProgram;
  }
  //редактирование уп
  onClickEdit() {
    const programId = this.program?.id;
    if (!programId) {
      this.nService.showWarning(new TextT('DIALOG.PROGRAM.NOT-PROGRAM'));
      return;
    }

    this.inProgress.set(true);
    const updateProgram = this.createNewProgram();
    this.programService.update(updateProgram)
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(updateProgram => {
        this.inProgress.set(false);
        if (!updateProgram) {
          return;
        }
        this.activeModal.close(new DialogResultStore(DialogResultEnum.ACCEPT, this.program, updateProgram, true));
      });
  }
  //нажали на отмену и закрыли с результатом CANCEL
  onClickCancel() {
    this.activeModal.close(new DialogResultStore(DialogResultEnum.CANCEL));
  }
}
