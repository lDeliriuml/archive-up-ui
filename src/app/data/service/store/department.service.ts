import {inject, Injectable} from '@angular/core';
import {catchError, map, Observable, of} from 'rxjs';
import {plainToInstance} from 'class-transformer';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {SearchConfig, SORT_DIRECTION} from '../../../shared/model/search/search.config';
import {DepartmentApiService} from '../api/search/department-api.service';
import {DepartmentStore} from '../../model/store/department/department-store';
import {DEPARTMENT_LIST_SORT_FIELD} from './store.config';
import {SharedChecker} from '../../../shared/shared-constant.config';
import {TextT} from '../../../shared/translate/translate.config';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  private readonly nService = inject(NotificationService);
  private readonly departmentApiService = inject(DepartmentApiService);

  //получить все отделы
  findAll(): Observable<DepartmentStore[]> {
    return this.departmentApiService.findAll()
      .pipe(
        map(dList => {
          if (SharedChecker.isNorU(dList)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.DEPARTMENT-LIST-IS-NULL', 'departmentApiService.findAll'));
            return [];
          }

          const transformDepartmentList = plainToInstance(DepartmentStore, dList);
          return SearchConfig.sortObjectsOnNumberOrStringField(transformDepartmentList, DEPARTMENT_LIST_SORT_FIELD, SORT_DIRECTION.Asc);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.DEPARTMENT-LIST-IS-ERROR'));
          return of([]);
        })
      );
  }
}
