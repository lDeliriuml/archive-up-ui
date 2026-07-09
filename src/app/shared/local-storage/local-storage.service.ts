import {inject, Injectable} from '@angular/core';
import {LS_APP_NAME, LS_APP_NAME_TEST} from '../../app-constant.config';
import {USER_UNDEFINED} from '../auth/auth.config';
import {environment} from '../../../environments/environment';
import {SharedEventsService} from '../service/shared-events.service';
import {SharedChecker} from '../shared-constant.config';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {
  private readonly seService = inject(SharedEventsService);
  private currentUser = USER_UNDEFINED;
  private lsName = LS_APP_NAME_TEST + ':' + this.currentUser.lsName;
  private lsCurrentUser: Record<string, unknown> = {};
  constructor() {
    this._subCurrentUser();
  }
  //получаем пользователя
  private _subCurrentUser() {
    this.seService.getCurrentUser()
      .subscribe(user => {
        if(SharedChecker.isNorU(user)) return;

        this.currentUser = user;
        this.lsName = (environment.test ? LS_APP_NAME_TEST : LS_APP_NAME) + ':' + this.currentUser.lsName;
        this.lsCurrentUser = this.getWholeLS();
      });
  }
  //установка нового значения LS
  private setLS(valueLS: Record<string, unknown>) {
    localStorage.setItem(encodeURI(this.lsName), JSON.stringify(valueLS));
  }
  // Получение значения всего LS
  private getWholeLS(): Record<string, unknown> {
    const valueLS = localStorage.getItem(encodeURI(this.lsName));
    if (valueLS) return JSON.parse(valueLS)
    else return {};
  }
  //получить значение всего LS для текущего пользователя
  getLSCurrentUser() {
    return this.lsCurrentUser;
  }
  // Получение конкретного значения в LS текущего пользователя
  getPropertyLS(propertyName: string): any {
    return this.lsCurrentUser[propertyName];
  }
  // Добавление значения в LS
  addPropertyLS(propertyName: string, propertyValue: any): void {
    const valueLS = this.getWholeLS();
    valueLS[propertyName] = propertyValue;
    this.setLS(valueLS);
  }
  // Удаление LS этого пользователя для данного ПО
  deleteCurrentLS(): void {
    localStorage.removeItem(encodeURI(this.lsName));
    this.lsCurrentUser = this.getWholeLS();
  }
  // Удаление LS этого пользователя для данного ПО
  deleteLS(nameLS: string): void {
    localStorage.removeItem(encodeURI(nameLS));
  }
}
