import {inject, Injectable} from '@angular/core';
import {catchError, map, Observable, of, Subject, takeUntil, throwError} from 'rxjs';
import {plainToInstance} from 'class-transformer';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {CncProgramJournalSearch} from '../../model/search/cnc-program-journal-search';
import {CncProgramJournalApiService} from '../api/cnc-program-journal-api.service';
import {CncProgramJournalViewDTO} from '../../model/dto/cnc-program-journal/cnc-program-journal-view-dto';
import {CncProgramJournalViewStore} from '../../model/store/cnc-program-journal/cnc-program-journal-view-store';
import {SharedChecker} from '../../../shared/shared-constant.config';
import {TextT} from '../../../shared/translate/translate.config';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalService {
  private readonly nService = inject(NotificationService);
  private readonly cpjApiService = inject(CncProgramJournalApiService);
  private cancelSearchPageView$ = new Subject<void>();

  //получить список комплектов с заданными фильтрами постранично
  searchPageView(cpjSearch: CncProgramJournalSearch): Observable<any> {
    this.cancelSearchPageView$.next();
    return this.cpjApiService.searchPageView(cpjSearch)
      .pipe(
        takeUntil(this.cancelSearchPageView$),
        map(response => {
          if (SharedChecker.isNorU(response?.content)) {
            this.nService.showWarningFixedAdm(new TextT('ERROR.PROGRAM-JOURNAL-PAGE-LIST-IS-NULL', 'cpjApiService.searchPageView'));
            return null;
          }

          return {... response,
            content: response.content
              .map((cpjvDTO: CncProgramJournalViewDTO) => plainToInstance(CncProgramJournalViewStore, cpjvDTO))
          };
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-JOURNAL-PAGE-LIST-IS-ERROR'));
          return of(null);
        })
      );
  }
}
