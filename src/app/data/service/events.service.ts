import {inject, Injectable} from '@angular/core';
import {SharedEventsService} from '../../shared/service/shared-events.service';
import {UserStore} from '../../shared/auth/model/store/user-store';
import {ThemeEnum} from '../../shared/theme/theme.config';
import {Language, TextT} from '../../shared/translate/translate.config';
import {RoleStore} from '../../shared/auth/model/store/role-store';
import {InstructionStore} from '../../shared/model/store/instruction-store';
import {BehaviorSubject} from 'rxjs';
import {FontSizeEnum, TabTypeEnum} from '../../app-constant.config';
import {CncProgramSetSearch} from '../model/search/cnc-program-set-search';
import {CncProgramSetStore} from '../model/store/cnc-program-set/cnc-program-set-store';
import {NewsStore} from '../../shared/view/dialogs/news-dialog/model/store/news-store';

@Injectable({
  providedIn: 'root',
})
export class EventsService {
  private seService = inject(SharedEventsService);
  //текущий пользователь
  setCurrentUser(user: UserStore) {
    this.seService.setCurrentUser(user);
  }
  getCurrentUser() {
    return this.seService.getCurrentUser();
  }

  //показать/скрыть tooltip
  showTooltip() {
    this.seService.showTooltip();
  }
  hideTooltip(){
    return this.seService.hideTooltip();
  }
  getTooltipState() {
    return this.seService.getTooltipState();
  }

  //текущая тема
  setCurrentAppTheme(theme: ThemeEnum) {
    this.seService.setCurrentAppTheme(theme);
  }
  getCurrentAppTheme(){
    return this.seService.getCurrentAppTheme();
  }

  //текущий язык сайта
  setCurrentLanguage(language: Language) {
    this.seService.setCurrentLanguage(language);
  }
  getCurrentLanguage() {
    return this.seService.getCurrentLanguage();
  }

  //версия сайта для пользователя
  setUserAppVersion(version: string) {
    this.seService.setUserAppVersion(version);
  }
  getUserAppVersion(){
    return this.seService.getUserAppVersion();
  }

  //текущая версия сайта
  setCurrentAppVersion(version: string) {
    this.seService.setCurrentAppVersion(version);
  }
  getCurrentAppVersion(){
    return this.seService.getCurrentAppVersion();
  }

  //текущая роль
  setCurrentRole(role: RoleStore) {
    this.seService.setCurrentRole(role);
  }
  getCurrentRole() {
    return this.seService.getCurrentRole();
  }

  //активность вкладки с ПО
  setAppTabVisibility(visibilityState: DocumentVisibilityState) {
    this.seService.setAppTabVisibility(visibilityState);
  }
  getAppTabVisibility() {
    return this.seService.getAppTabVisibility();
  }

  //флаг сброса локального хранилища текущего пользователя
  setFlagResetLS(flag: boolean = true) {
    this.seService.setFlagResetLS(flag);
  }
  getFlagResetLS() {
    return this.seService.getFlagResetLS();
  }

  //флаг выхода из приложения
  setFlagExitApp(flag: boolean = true) {
    this.seService.setFlagExitApp(flag);
  }
  getFlagExitApp() {
    return this.seService.getFlagExitApp();
  }

  //флаг выхода пользователя из платформы
  setFlagChangeUser(flag: boolean = true) {
    this.seService.setFlagChangeUser(flag);
  }
  getFlagChangeUser() {
    return this.seService.getFlagChangeUser();
  }

  //флаг закрытия окна настроек
  setFlagCloseSettings(flag: boolean = true) {
    this.seService.setFlagCloseSettings(flag);
  }
  getFlagCloseSettings() {
    return this.seService.getFlagCloseSettings();
  }

  //наименование приложения
  setAppName(name: TextT | string) {
    this.seService.setAppName(name);
  }
  getAppName(){
    return this.seService.getAppName();
  }

  //наименование вкладки с инструкцией
  setInstruction(instruction: InstructionStore) {
    this.seService.setInstruction(instruction);
  }
  getInstruction(){
    return this.seService.getInstruction();
  }

  //новости
  setNews(news: NewsStore[]) {
    this.seService.setNews(news);
  }
  getNews() {
    return this.seService.getNews();
  }

  /*----------------------------- Методы не находящиеся в SharedEventsService ----------------------------------------*/

  //текущая вкладка
  private currentTab$ = new BehaviorSubject<TabTypeEnum>(TabTypeEnum.UP);
  setCurrentTab(currentTab: TabTypeEnum) {
    this.currentTab$.next(currentTab);
  }
  getCurrentTab() {
    return this.currentTab$.asObservable();
  }

  //текущий выбранный комплект УП
  private selectedProgramSet$ = new BehaviorSubject<CncProgramSetStore | null>(null);
  setSelectedProgramSet(selectedProgramSet: CncProgramSetStore | null) {
    this.selectedProgramSet$.next(selectedProgramSet);
  }
  getSelectedProgramSet() {
    return this.selectedProgramSet$.asObservable();
  }

  //текущий размер шрифта для таблиц во вкладке архив УП
  private fontSizeArchiveUp$ = new BehaviorSubject<FontSizeEnum | null>(null);
  setFontSizeArchiveUp(fs: FontSizeEnum) {
    this.fontSizeArchiveUp$.next(fs);
  }
  getFontSizeArchiveUp() {
    return this.fontSizeArchiveUp$.asObservable();
  }

  //текущий размер шрифта для таблиц во вкладке журнал действий с УП
  private fontSizeActionJournalUp$ = new BehaviorSubject<FontSizeEnum | null>(null);
  setFontSizeActionJournalUp(fs: FontSizeEnum) {
    this.fontSizeActionJournalUp$.next(fs);
  }
  getFontSizeActionJournalUp() {
    return this.fontSizeActionJournalUp$.asObservable();
  }

  //текущий фильтр комплектов УП
  private filterProgramSet$ = new BehaviorSubject<CncProgramSetSearch | null>(null);
  setFilterProgramSet(filter: CncProgramSetSearch) {
    this.filterProgramSet$.next(filter);
  }
  getFilterProgramSet() {
    return this.filterProgramSet$.asObservable();
  }
  getFilterProgramSetValue() {
    return this.filterProgramSet$.getValue();
  }
}
