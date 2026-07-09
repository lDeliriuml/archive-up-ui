import {ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {ThemeService} from './shared/theme/theme.service';
import {DEFAULT_THEME} from './shared/theme/theme.config';
import {Spinner} from './shared/view/components/spinner/spinner/spinner';
import {AuthService} from './shared/auth/auth.service';
import {
  ROLE_UNDEFINED,
  USER_DEVELOPMENT,
  USER_UNDEFINED,
  USER_PRODUCTION
} from './shared/auth/auth.config';
import {LocalStorageEnum} from './shared/local-storage/local-storage.config';
import {LocalStorageService} from './shared/local-storage/local-storage.service';
import {DEFAULT_LANGUAGE, LANGUAGE} from './shared/translate/translate.config';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {environment} from '../environments/environment';
import {fromEvent} from 'rxjs';
import {NotificationList} from './shared/view/components/notifications/notification-list/notification-list';
import {EventsService} from './data/service/events.service';
import {
  FontSizeEnum,
  LS_FILTER_PROGRAM_SET, LS_FONT_SIZE_AJU,
  LS_FONT_SIZE_AU
} from './app-constant.config';
import {DEFAULT_APP_VERSION, DEFAULT_TOOLTIP_STATE, SharedChecker} from './shared/shared-constant.config';
import {CncProgramSetSearch} from './data/model/search/cnc-program-set-search';

@Component({
  selector: 'app-root',
  imports: [TranslatePipe, Spinner, RouterOutlet, NotificationList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements OnInit{
  private readonly authService = inject(AuthService);
  private readonly eService = inject(EventsService);
  private readonly lsService = inject(LocalStorageService);
  private readonly themeService = inject(ThemeService);
  private readonly tService = inject(TranslateService);
  private readonly unsubscribeAfterDestroy = inject(DestroyRef);

  protected cookieEnabled = false;
  private currentUser = USER_UNDEFINED;

  ngOnInit() {
    this.initTranslate();
    if(!this.cookieIsActive()) return;
    this.initUserAndLocalStorage();
  }

  //инициализация переводов
  initTranslate(): void {
    this.tService.addLangs(Object.values(LANGUAGE));
    this.tService.setFallbackLang(DEFAULT_LANGUAGE);
    this.tService.use(DEFAULT_LANGUAGE);
  }
  //проверяем включены ли cookie (они нужны для jwt-токена)
  cookieIsActive() {
    this.cookieEnabled = navigator.cookieEnabled;
    return this.cookieEnabled;
  }
  //получение пользователя и работа с LS
  initUserAndLocalStorage(){
    this.authService.getUserAuthorized()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe( user => {
        if (environment.auth) {
          if (user === USER_UNDEFINED) return;

          this.currentUser = user;
        }
        else {
          environment.production ? this.currentUser = USER_PRODUCTION : this.currentUser = USER_DEVELOPMENT;
        }

        //куча подписок на разные вещи
        this._changeTooltipState();
        this._changeTheme();
        this._changeLanguage();
        this._getUserAppVersion();
        this._changeRole();
        this._changeFilterProgramSet();
        this._appTabVisibility();
        this._resetLS();
        this._exitApp();
        this._changeUser();
        this._changeFontSizeArchiveUp();
        this._changeFontSizeActionJournalUp();

        this.eService.setCurrentUser(this.currentUser);//устанавливаем текущего пользователя для приложения
        this.initLSValues();
      });
  }
  //подписка на статус подсказок
  _changeTooltipState(){
    this.eService.getTooltipState()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe( state => {
        if (SharedChecker.isNorU(state)) return;

        this.lsService.addPropertyLS(LocalStorageEnum.APP_TOOLTIP_STATE, state);
      });
  }
  //подписка на смену темы
  _changeTheme(){
    this.eService.getCurrentAppTheme()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe( theme => {
        if (theme) {
          this.themeService.changeTheme(theme);
          this.lsService.addPropertyLS(LocalStorageEnum.APP_THEME, theme);
        }
      });
  }
  //подписка на смену языка
  _changeLanguage() {
    this.eService.getCurrentLanguage()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(language => {
        if (language) {
          this.tService.use(language);
          this.lsService.addPropertyLS(LocalStorageEnum.APP_LANGUAGE, language);
        }
      });
  }
  //подписка на версию приложения
  _getUserAppVersion() {
    this.eService.getUserAppVersion()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(version => {
        if (version)
          this.lsService.addPropertyLS(LocalStorageEnum.APP_VERSION, version);
      });
  }
  //подписка на смену роли
  _changeRole() {
    this.eService.getCurrentRole()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(role => {
        if (role) {
          this.lsService.addPropertyLS(LocalStorageEnum.USER_ROLE, role.name);
        }
      });
  }
  //подписка на смену фильтра комплектовУП
  _changeFilterProgramSet() {
    this.eService.getFilterProgramSet()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(filterPS => {
        if (filterPS) {
          this.lsService.addPropertyLS(LS_FILTER_PROGRAM_SET, filterPS);
        }
      });
  }
  //подписка на активность вкладки с ПО
  _appTabVisibility() {
    fromEvent(document, 'visibilitychange')
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(() => {
        this.eService.setAppTabVisibility(document.visibilityState)
      });
  }
  //подписка на сброс локал сториджа
  _resetLS() {
    this.eService.getFlagResetLS()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(flagResetLS => {
        if (flagResetLS) {
          this.lsService.deleteCurrentLS();
          this.initLSValues();
          this.eService.setFlagResetLS(false);
        }
      });
  }
  //подписка на выход из приложения
  _exitApp() {
    this.eService.getFlagExitApp()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(flagExitApp => {
        if (flagExitApp) {
          this.authService.openPlatformPage();
          this.eService.setFlagExitApp(false);
        }
      });
  }
  //подписка на смену пользователя
  _changeUser() {
    this.eService.getFlagChangeUser()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(flagChangeUser => {
        if (flagChangeUser) {
          this.authService.logout();
        }
      });
  }
  //подписка на смену размера шрифта
  _changeFontSizeArchiveUp() {
    this.eService.getFontSizeArchiveUp()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(fontSize => {
        if (!SharedChecker.isNull(fontSize)){
          this.lsService.addPropertyLS(LS_FONT_SIZE_AU, fontSize);
        }
      });
  }
  //подписка на смену размера шрифта
  _changeFontSizeActionJournalUp() {
    this.eService.getFontSizeActionJournalUp()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(fontSize => {
        if (SharedChecker.isNull(fontSize))
          return;

        this.lsService.addPropertyLS(LS_FONT_SIZE_AJU, fontSize);
      });
  }

  //чтение переменных из локального хранилища
  initLSValues() {
    //инициализация состояния подсказок
    const tooltipLS = this.lsService.getPropertyLS(LocalStorageEnum.APP_TOOLTIP_STATE);
    const tooltip = SharedChecker.isNorU(tooltipLS) ? DEFAULT_TOOLTIP_STATE : tooltipLS;
    tooltip ? this.eService.showTooltip() : this.eService.hideTooltip();

    //инициализация темы приложения
    const themeLS = this.lsService.getPropertyLS(LocalStorageEnum.APP_THEME);
    const theme = themeLS ? themeLS : DEFAULT_THEME;
    this.eService.setCurrentAppTheme(theme);

    //инициализация языка приложения
    const languageLS = this.lsService.getPropertyLS(LocalStorageEnum.APP_LANGUAGE);
    const language = languageLS ? languageLS : DEFAULT_LANGUAGE;
    this.eService.setCurrentLanguage(language);

    //инициализация версии ПО приложения (для колокольчика уведомлений о нововведениях)
    const appVersionLS = this.lsService.getPropertyLS(LocalStorageEnum.APP_VERSION);
    const appVersion = appVersionLS ? appVersionLS : DEFAULT_APP_VERSION;
    this.eService.setUserAppVersion(appVersion);

    //инициализация фильтра для таблицы комплектов УП
    const fpsLS = this.lsService.getPropertyLS(LS_FILTER_PROGRAM_SET);
    const fps = !(SharedChecker.isNorU(fpsLS)) ? fpsLS : new CncProgramSetSearch();
    this.eService.setFilterProgramSet(fps);

    //инициализация размера шрифта вкладки 'Архив УП'
    const fsauLS = this.lsService.getPropertyLS(LS_FONT_SIZE_AU);
    const fsau = !(SharedChecker.isNorU(fsauLS)) ? fsauLS : FontSizeEnum.NORMAL;
    this.eService.setFontSizeArchiveUp(fsau);

    //инициализация размера шрифта вкладки 'Журнал действий с УП'
    const fsajuLS = this.lsService.getPropertyLS(LS_FONT_SIZE_AJU);
    const fsaju = !(SharedChecker.isNorU(fsajuLS)) ? fsajuLS : FontSizeEnum.NORMAL;
    this.eService.setFontSizeActionJournalUp(fsaju);

    //инициализация начальной роли пользователя приложения
    const userRoleLS = this.lsService.getPropertyLS(LocalStorageEnum.USER_ROLE);
    let userRole;
    if (!this.currentUser.roleSetForApp || this.currentUser.roleSetForApp.length == 0)
      userRole = ROLE_UNDEFINED;
    else {
      const userRoleTmp = this.currentUser.roleSetForApp.find(role => role.name === userRoleLS);
      userRole = userRoleTmp ? userRoleTmp : this.currentUser.roleSetForApp[0];
    }
    this.eService.setCurrentRole(userRole);
  }
}
