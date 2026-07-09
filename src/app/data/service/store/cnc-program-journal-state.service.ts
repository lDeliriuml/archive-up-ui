import {inject, Injectable} from '@angular/core';
import {catchError, map, Observable, of} from 'rxjs';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {CncProgramJournalStateStore} from '../../model/store/cnc-program-journal-state/cnc-program-journal-state-store';
import {CncProgramJournalStateApiService} from '../api/cnc-program-journal-state-api.service';
import { SharedChecker } from '../../../shared/shared-constant.config';
import {TextT} from '../../../shared/translate/translate.config';
import { plainToInstance } from 'class-transformer';
import {SearchConfig, SORT_DIRECTION} from '../../../shared/model/search/search.config';
import {PROGRAM_JOURNAL_STATE_LIST_SORT_FIELD} from './store.config';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalStateService {
  private readonly nService = inject(NotificationService);
  private readonly cpjStateApiService = inject(CncProgramJournalStateApiService);

  //получить все статусы
  findAll(): Observable<CncProgramJournalStateStore[]> {
    return this.cpjStateApiService.findAll()
      .pipe(
        map(cpjsList => {
          if (SharedChecker.isNorU(cpjsList)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM-JOURNAL-STATE-LIST-IS-NULL', 'cpjStateApiService.findAll'));
            return [];
          }

          const transformCpjsList = plainToInstance(CncProgramJournalStateStore, cpjsList);
          return SearchConfig.sortObjectsOnNumberOrStringField(transformCpjsList, PROGRAM_JOURNAL_STATE_LIST_SORT_FIELD, SORT_DIRECTION.Asc);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-JOURNAL-STATE-LIST-IS-ERROR'));
          return of([]);
        })
      );
  }
}
