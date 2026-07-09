import {inject, Injectable} from '@angular/core';
import {catchError, map, Observable, of} from 'rxjs';
import {UserApiService} from '../api/user-api.service';
import {UserStore} from '../../model/store/user/user-store';
import {plainToInstance} from 'class-transformer';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {SearchConfig, SORT_DIRECTION} from '../../../shared/model/search/search.config';
import {USER_LIST_SORT_FIELD} from './store.config';
import {UserViewStore} from '../../model/store/user/user-view-store';
import {UserSearch} from '../../model/search/user-search';
import {SharedChecker} from '../../../shared/shared-constant.config';
import {TextT} from '../../../shared/translate/translate.config';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly nService = inject(NotificationService);
  private readonly userApiService = inject(UserApiService);

  //получить текущего пользователя
  getCurrentUser(): Observable<UserStore | null> {
    return this.userApiService.getCurrentUser()
      .pipe(
        map(uDTO => {
          if (SharedChecker.isNorU(uDTO)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.CURRENT-USER-IS-NULL', 'userApiService.getCurrentUser'));
            return null;
          }

          return plainToInstance(UserStore, uDTO);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.CURRENT-USER-IS-ERROR'));
          return of(null);
        })
      );
  }
  //найти пользователей по фильтру
  searchView(uSearch: UserSearch): Observable<UserViewStore[]> {
    return this.userApiService.searchView(uSearch)
      .pipe(
        map(uList => {
          if (SharedChecker.isNorU(uList)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.USER-LIST-IS-NULL', 'userApiService.searchView'));
            return [];
          }

          const transformUserList = plainToInstance(UserViewStore, uList);
          return SearchConfig.sortObjectsOnNumberOrStringField(transformUserList, USER_LIST_SORT_FIELD, SORT_DIRECTION.Asc);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.USER-LIST-IS-ERROR'));
          return of([]);
        })
      );
  }
  //получить всех пользователей
  findAll(): Observable<UserStore[]> {
    return this.userApiService.findAll()
      .pipe(
        map(uList => {
          if (SharedChecker.isNorU(uList)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.USER-LIST-IS-NULL', 'userApiService.findAll'));
            return [];
          }

          const transformUserList = plainToInstance(UserStore, uList);
          return SearchConfig.sortObjectsOnNumberOrStringField(transformUserList, USER_LIST_SORT_FIELD, SORT_DIRECTION.Asc);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.USER-LIST-IS-ERROR'));
          return of([]);
        })
      );
  }
}
