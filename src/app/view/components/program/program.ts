import {ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {EventsService} from '../../../data/service/events.service';
import {Table} from '../../../shared/view/components/table/table/table';
import {LIST_IS_EMPTY, TABLE_SIZE} from '../../../shared/view/components/table/table.config';
import {
  CNC_PROGRAM_VIEW_FIELD_LIST, CNC_PROGRAM_VIEW_OPER_TEH_FIELD_LIST,
  CncProgramViewStore
} from '../../../data/model/store/cnc-program/cnc-program-view-store';
import {CncProgramStore} from '../../../data/model/store/cnc-program/cnc-program-store';
import {NgbDropdownItem, NgbTooltip} from '@ng-bootstrap/ng-bootstrap';
import {TranslatePipe} from '@ngx-translate/core';
import {FontSizeEnum} from '../../../app-constant.config';
import {DialogModeEnum, DialogResultEnum, DialogSizeEnum} from '../../../shared/open-dialog/dialog.config';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {TextT} from '../../../shared/translate/translate.config';
import {
  DEFAULT_ND,
  DEFAULT_NT, DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  SharedChecker
} from '../../../shared/shared-constant.config';
import {TableSelectedStore} from '../../../shared/view/components/table/model/store/table-selected-store';
import {CncProgramService} from '../../../data/service/store/cnc-program.service';
import {SharedDialogsService} from '../../../shared/open-dialog/shared-dialogs.service';
import {DialogsService} from '../../../data/service/dialogs.service';
import {DialogResultStore} from '../../../shared/open-dialog/model/store/dialog-result-store';
import {AuthAccessDirective} from '../../../shared/auth/auth-access.directive';
import {ROLE_UNDEFINED, UserRoleAppEnum} from '../../../shared/auth/auth.config';
import {RoleStore} from '../../../shared/auth/model/store/role-store';
import {CncProgramSetStore} from '../../../data/model/store/cnc-program-set/cnc-program-set-store';

@Component({
  selector: 'app-program',
  imports: [
    Table,
    NgbTooltip,
    TranslatePipe,
    AuthAccessDirective,
    NgbDropdownItem
  ],
  templateUrl: './program.html',
  styleUrl: './program.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Program {
  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  private readonly invalidDseOsn = [DEFAULT_NT.toLowerCase(), DEFAULT_ND.toLowerCase()];
  protected readonly DialogModeEnum = DialogModeEnum;
  protected readonly UserRoleAppEnum = UserRoleAppEnum;

  private readonly destroyRef = inject(DestroyRef);
  private readonly eService = inject(EventsService);
  private readonly nService = inject(NotificationService);
  private readonly sdService = inject(SharedDialogsService);
  private readonly dService = inject(DialogsService);
  private readonly programService = inject(CncProgramService);

  currentRole = signal<RoleStore>(ROLE_UNDEFINED);
  fontSize = signal(FontSizeEnum.NORMAL);
  protected readonly tooltipIsHide = signal(false);
  selectedProgramSet = signal<CncProgramSetStore | null>(null);
  programViewTextTable = signal<TextT | string>(new TextT(LIST_IS_EMPTY));
  programViewFieldList = signal<string[]>(CNC_PROGRAM_VIEW_FIELD_LIST);
  programViewList = signal<CncProgramViewStore[]>([]);
  programViewTotalFounded = signal<number>(0);
  infoFromProgramSet = computed(() => {
    const selectedProgramSetView = this.selectedProgramSet();
    const dse = selectedProgramSetView?.oboznDse;
    const osn = selectedProgramSetView?.oboznOsn;

    const validDse = dse && !this.invalidDseOsn.includes(dse.toLowerCase());
    const validOsn = osn && !this.invalidDseOsn.includes(osn.toLowerCase());

    if (!validDse) return  osn ?? '';
    return validOsn ? `${dse}/${osn}` : dse;
  });

  selectedProgramView = signal<CncProgramViewStore | null>(null);
  selectedProgram = signal<CncProgramStore | null>(null);
  selectedProgramViewIsView = false;

  constructor() {
    this.subFontSize();
    this.subCurrentRole();
    this.subTooltipState();
    this.subSelectedProgramSet();
    effect(() => {
      const selectedProgramSet = this.selectedProgramSet();
      this.selectedProgramView.set(null);
      if (!selectedProgramSet) {
        this.resetTableProgram('TABLE.PROGRAM.NEED-SELECT-SET');
        return;
      }

      if (!selectedProgramSet.programs) {
        this.resetTableProgram('TABLE.PROGRAM.LIST-IS-EMPTY');
        return;
      }
      this.programViewList.set(selectedProgramSet.programs);
      this.programViewTotalFounded.set(selectedProgramSet.programs.length);
      this.programViewTextTable.set(new TextT('TABLE.PROGRAM.LIST-IS-DOWNLOAD'));
    });
    effect(() => {
      this.getProgram(this.selectedProgramView());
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
        this.initTableFieldList();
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
      })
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
  //подписка на получение выбранного комплекта
  subSelectedProgramSet() {
    this.eService.getSelectedProgramSet()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(selectedProgramSet => {
        this.selectedProgramSet.set(selectedProgramSet);
      });
  }
  //инициализация нужных столбцов таблицы
  initTableFieldList() {
    switch (this.currentRole().name) {
      case UserRoleAppEnum.OPERATOR:
      case UserRoleAppEnum.OMIRUP:
      case UserRoleAppEnum.TOCHPU:
        this.programViewFieldList.set(CNC_PROGRAM_VIEW_OPER_TEH_FIELD_LIST);
        break;
      default:
        this.programViewFieldList.set(CNC_PROGRAM_VIEW_FIELD_LIST);
    }
  }
  //сброс найденных УП
  resetTableProgram(keyForTextTable: string) {
    this.programViewList.set([]);
    this.programViewTotalFounded.set(0);
    this.programViewTextTable.set(new TextT(keyForTextTable));
    this.selectedProgramView.set(null);
  }
  //выбор конкретной УП
  onSelectProgramView(tableSelectedStore: TableSelectedStore<CncProgramViewStore>) {
    const selectedProgramView = {...tableSelectedStore.selectedObject};
    //если вызвали контекстное меню или двойной клик по УП, то
    if (tableSelectedStore.isContextMenu || tableSelectedStore.isShow) {
      this.selectedProgramViewIsView = tableSelectedStore.isShow;//ставим флаг просмотра пришедшим из таблицы
      this.selectedProgramView.set(selectedProgramView);//выбранную УП запоминаем
      return;//выходим из метода
    }
    //при обычном выборе (без контекстного и двойного клика)
    this.selectedProgramViewIsView = false;//флаг просмотра ставим как false
    //если id выбранной УП не равен id УП, выбранной до нее, то
    if (selectedProgramView.id !== this.selectedProgramView()?.id) {
      this.selectedProgramView.set(selectedProgramView);//делаем УП выбранной
    } else {//иначе
      this.selectedProgramView.set(null);//убираем выбор с выбранной УП
    }
  }
  //получение полных данных выбранного комплекта
  getProgram(programView: CncProgramViewStore | null) {
    if (!programView?.id) {
      this.selectedProgram.set(null);
      return;
    }

    this.programService.read(programView.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(program => {
        this.selectedProgram.set(program);
        if (this.selectedProgramViewIsView && program)
          this.onActionProgram(DialogModeEnum.VIEW, program);
      });
  }
  //действия с УП
  onActionProgram(dialogMode: DialogModeEnum, program: CncProgramStore | null = null) {
    if (![DialogModeEnum.ADD, DialogModeEnum.CREATE].includes(dialogMode) && !program)
      return this.nService.showNegative(new TextT('DIALOG.PROGRAM.IS-EMPTY'));

    this.dService.openProgramActionDialog(dialogMode, program)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((dialogResult: DialogResultStore) => {
        if ([DialogResultEnum.ACCEPT, DialogResultEnum.CONFIRM].includes(dialogResult.result)) {
          if (DialogModeEnum.DOWNLOAD === dialogMode)
            return;
          this.selectedProgramView.set(null);
          //обновляем выбранный комплект
          this.selectedProgramSet.update(currentProgramSet => {
            //находим индекс УП, которую обновляем, в списке УП выбранного комплекта
            const indexUpdateProgram = currentProgramSet?.programs?.findIndex(
              program => program.id === dialogResult.newObj?.id);
            //если индекс найден, то
            if (!SharedChecker.isUndefined(indexUpdateProgram)) {
              //создаем новый массив УП выбранного комплекта
              const updatedPrograms = [...currentProgramSet!.programs!];
              //обновляем нужную УП (обновятся данные которые отредактировали)
              updatedPrograms[indexUpdateProgram] = {... dialogResult.newObj as CncProgramStore};
              //возвращаем для обновления программ в выбранном комплекте
              return {...currentProgramSet, programs: updatedPrograms};
            }
            //если индекс не найден (что странно), то просто возвращаем исходный комплект
            return  currentProgramSet;
          });
        }
      });
  }
  //показываем содержимое файла УП
  onShowProgram(program: CncProgramStore | null) {
    if (!program?.id)
      return this.nService.showNegative(new TextT('DIALOG.PROGRAM.IS-EMPTY'));

    this.programService.getProgramFileContent(program.id, program.fileName)
      .subscribe(programContent => {
        if (!programContent)
          return;

        this.sdService.openInformationDialog(new TextT('DIALOG.PROGRAM.PROGRAM-FILE', program.originalFileName), programContent, DialogSizeEnum.XL);
      });
  }
  //показываем содержимое файла сертификата
  onShowCertificate(program: CncProgramStore | null) {
    if (!program?.id)
      return this.nService.showNegative(new TextT('DIALOG.PROGRAM.IS-EMPTY'));

    this.programService.getCertificateContent(program.id, program.certificateFileName)
      .subscribe(certificateContent => {
        if (!certificateContent)
          return;

        this.sdService.openInformationDialog(new TextT('DIALOG.PROGRAM.PROGRAM-CERTIFICATE', program.originalCertificateFileName),
          certificateContent?.rawJournal?.split('\n').filter(line=>line.trim() !== '').join('\n') ?? '', DialogSizeEnum.XL);
      });
  }

    protected readonly TABLE_SIZE = TABLE_SIZE;
}
