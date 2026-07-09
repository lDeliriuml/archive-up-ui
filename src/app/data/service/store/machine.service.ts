import {inject, Injectable} from '@angular/core';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {catchError, map, Observable, of} from 'rxjs';
import {plainToInstance} from 'class-transformer';
import {MachineStore} from '../../model/store/machine/machine-store';
import {MachineApiService} from '../api/machine-api.service';
import {SearchConfig, SORT_DIRECTION} from '../../../shared/model/search/search.config';
import {MACHINE_LIST_SORT_FIELD} from './store.config';
import {SharedChecker} from '../../../shared/shared-constant.config';
import {TextT} from '../../../shared/translate/translate.config';

@Injectable({
  providedIn: 'root',
})
export class MachineService {
  private readonly nService = inject(NotificationService);
  private readonly machineApiService = inject(MachineApiService);

  //получить все станки
  findAll(): Observable<MachineStore[]> {
    return this.machineApiService.findAll()
      .pipe(
        map(mList => {
          if (SharedChecker.isNorU(mList)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.MACHINE-LIST-IS-NULL', 'machineApiService.findAll'));
            return [];
          }

          const transformMachineList = plainToInstance(MachineStore, mList);
          return SearchConfig.sortObjectsOnNumberOrStringField(transformMachineList, MACHINE_LIST_SORT_FIELD, SORT_DIRECTION.Asc)
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.MACHINE-LIST-IS-ERROR'));
          return of([]);
        })
      );
  }
}
