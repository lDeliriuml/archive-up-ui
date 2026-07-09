import {ChangeDetectionStrategy, Component, DestroyRef, inject, signal, TemplateRef, viewChild} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {FontSizeEnum, TabTypeEnum} from '../../../app-constant.config';
import {TranslatePipe} from '@ngx-translate/core';
import {EventsService} from '../../../data/service/events.service';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {ArchiveUp} from '../archive-up/archive-up.component';
import {ArchiveUpJournal} from '../archive-up-journal/archive-up-journal';
import {NgbTooltip} from '@ng-bootstrap/ng-bootstrap';
import {AuthAccessDirective} from '../../../shared/auth/auth-access.directive';
import {UserRoleAppEnum} from '../../../shared/auth/auth.config';
import {
  DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  SharedChecker
} from '../../../shared/shared-constant.config';

@Component({
  selector: 'app-body',
  imports: [
    NgTemplateOutlet,
    TranslatePipe,
    ArchiveUp,
    ArchiveUpJournal,
    NgbTooltip,
    AuthAccessDirective
  ],
  templateUrl: './body.html',
  styleUrl: './body.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Body {
  private readonly eService = inject(EventsService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  protected readonly TableTypeEnum = TabTypeEnum;
  protected readonly UserRoleAppEnum = UserRoleAppEnum;

  private readonly tabUP = viewChild.required<TemplateRef<any>>(TabTypeEnum.UP);
  private readonly tabHistory = viewChild.required<TemplateRef<any>>(TabTypeEnum.HISTORY);
  protected readonly selectedTab = signal(TabTypeEnum.UP);
  protected readonly fontSizeArchiveUp = signal(FontSizeEnum.NORMAL);
  protected readonly fontSizeActionJournalUp = signal(FontSizeEnum.NORMAL);
  protected readonly tooltipIsHide = signal(false);

  constructor() {
    this.subChangeTab();
    this.subFontSizeArchiveUp();
    this.subFontSizeArchiveUpJournal();
    this.subTooltipState();
  }
  //подписка на смену вкладки приложения
  subChangeTab() {
    this.eService.getCurrentTab()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(currentTab => {
        this.selectedTab.set(currentTab);
      });
  }
  //подписка на получение текущего размера шрифта для таблиц на вкладке архив уп
  subFontSizeArchiveUp() {
    this.eService.getFontSizeArchiveUp()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(newFS => {
        if (SharedChecker.isNull(newFS))
          return;

        this.fontSizeArchiveUp.set(newFS);
      });
  }
  //подписка на получение текущего размера шрифта для таблиц на вкладке журнал действий с уп
  subFontSizeArchiveUpJournal() {
    this.eService.getFontSizeActionJournalUp()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(newFS => {
        if (!newFS)
          return;

        this.fontSizeActionJournalUp.set(newFS);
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
  //выбор вкладки с таблицами
  onClickTab(tabName: TabTypeEnum): void {
    this.eService.setCurrentTab(tabName);
  }
  //получение шаблона для отображения таблиц во вкладках
  getTabTemplateRef(): TemplateRef<any> {
    switch (this.selectedTab()) {
      case TabTypeEnum.UP: return this.tabUP();
      case TabTypeEnum.HISTORY: return this.tabHistory();
      default: return this.tabUP();
    }
  }
  //изменение размера шрифта
  changeFontSizeArchiveUp() {
    switch (this.fontSizeArchiveUp()) {
      case FontSizeEnum.SMALL:
        this.eService.setFontSizeArchiveUp(FontSizeEnum.NORMAL);
        break;
      case FontSizeEnum.NORMAL:
        this.eService.setFontSizeArchiveUp(FontSizeEnum.HIGH);
        break;
      case FontSizeEnum.HIGH:
        this.eService.setFontSizeArchiveUp(FontSizeEnum.SMALL);
        break;
      default:
        this.eService.setFontSizeArchiveUp(FontSizeEnum.NORMAL);
        break;
    }
  }
  //изменение размера шрифта
  changeFontSizeActionJournalUp() {
    switch (this.fontSizeActionJournalUp()) {
      case FontSizeEnum.SMALL:
        this.eService.setFontSizeActionJournalUp(FontSizeEnum.NORMAL);
        break;
      case FontSizeEnum.NORMAL:
        this.eService.setFontSizeActionJournalUp(FontSizeEnum.HIGH);
        break;
      case FontSizeEnum.HIGH:
        this.eService.setFontSizeActionJournalUp(FontSizeEnum.SMALL);
        break;
      default:
        this.eService.setFontSizeActionJournalUp(FontSizeEnum.NORMAL);
        break;
    }
  }
}
