import {inject, Injectable} from '@angular/core';
import {CncProgramSetApiService} from '../api/cnc-program-set-api.service';
import {catchError, map, Observable, of, Subject, takeUntil, throwError} from 'rxjs';
import {CncProgramSetStore} from '../../model/store/cnc-program-set/cnc-program-set-store';
import {CncProgramSetSearch} from '../../model/search/cnc-program-set-search';
import {instanceToPlain, plainToInstance} from 'class-transformer';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {CncProgramSetViewStore} from '../../model/store/cnc-program-set/cnc-program-set-view-store';
import {CncProgramSetViewDTO} from '../../model/dto/cnc-program-set/cnc-program-set-view-dto';
import {CncProgramSetCreateStore} from '../../model/store/cnc-program-set-create-store';
import {SharedChecker} from '../../../shared/shared-constant.config';
import { TextT } from '../../../shared/translate/translate.config';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetService {
  private readonly nService = inject(NotificationService);
  private readonly cpsApiService = inject(CncProgramSetApiService);
  private cancelSearchPageView$ = new Subject<void>();
  //создать комплект
  createFD(cpsc: CncProgramSetCreateStore, fileList: File[]): Observable<CncProgramSetStore | null> {
    const formData = new FormData();
    formData.append('programSetCreationParams', JSON.stringify(cpsc));//todo хм.... надо подумать, может все же как-то конвертировать в DTO из Store
    fileList.forEach(file => {
      formData.append(file.name, file, file.name);
    });
    return this.cpsApiService.createFD(formData)
      .pipe(
        map(cpsDTO => {
          if (SharedChecker.isNorU(cpsDTO)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM-SET.CREATE-IS-NULL'));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM-SET.IS-CREATE', cpsDTO.id));
          return plainToInstance(CncProgramSetStore, cpsDTO)
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-SET.CREATE-IS-ERROR'));
          return of(null);
        })
      );
    }
  //получить данные о комплекте
  read(id: number): Observable<CncProgramSetStore | null> {
    return this.cpsApiService.read(id)
      .pipe(
        map(cpsDTO => {
          if (SharedChecker.isNorU(cpsDTO)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM-SET.IS-NULL', id));
            return null;
          }

          return plainToInstance(CncProgramSetStore, cpsDTO);
        }),
        catchError(error => {
          console.warn(error);
            //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
            this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-SET.IS-ERROR', id));
          return of(null);
        })
      );
  }
  //скачать файлы УП и сертификаты комплекта
  download(id: number): Observable<any> {
    return this.cpsApiService.downloadAllFiles(id)
      .pipe(
        map(download => {
          if (SharedChecker.isNorU(download)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM-SET.DOWNLOAD-IS-NULL', id));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM-SET.IS-DOWNLOAD', id));
          return download;
        }),
        catchError(error => {
           console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-SET.DOWNLOAD-IS-ERROR', id));
          return of(null);
        })
      );
    }
  //скачать только файлы УП комплекта
  downloadPrograms(id: number): Observable<any> {
    return this.cpsApiService.downloadProgramFiles(id)
      .pipe(
        map(downloadProgram => {
          if (SharedChecker.isNorU(downloadProgram)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM-SET.DOWNLOAD-PROGRAM-IS-NULL', id));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM-SET.IS-DOWNLOAD-PROGRAM', id));
          return downloadProgram;
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-SET.DOWNLOAD-PROGRAM-IS-ERROR', id));
          return of(null);
        })
      );
  }
  //обновить комплект
  update(updateProgramSet: CncProgramSetStore): Observable<CncProgramSetStore | null> {
    return this.cpsApiService.update(instanceToPlain(updateProgramSet))
      .pipe(
        map(cpsDTO => {
          if (SharedChecker.isNorU(cpsDTO)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM-SET.UPDATE-IS-NULL', updateProgramSet.id));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM-SET.IS-UPDATE', updateProgramSet.id));
          return plainToInstance(CncProgramSetStore, cpsDTO);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-SET.UPDATE-IS-ERROR', updateProgramSet.id));
          return of(null);
        })
      );
  }
  //удалить комплект
  delete(id: number): Observable<boolean> {
    return this.cpsApiService.delete(id)
      .pipe(
        map(isDelete => {
          if (SharedChecker.isNorU(isDelete)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM-SET.DELETE-IS-NULL', id));
            return false;
          }
          isDelete ?
            this.nService.showPositive(new TextT('DIALOG.PROGRAM-SET.IS-DELETE', id)) :
            this.nService.showNegative(new TextT('DIALOG.PROGRAM-SET.NOT-UPDATE', id));
          return isDelete;
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-SET.DELETE-IS-ERROR', id));
          return of(false);
        })
      );
  }
  //получить список комплектов с заданными фильтрами постранично
  searchPageView(cpsSearch: CncProgramSetSearch): Observable<any> {
    this.cancelSearchPageView$.next();
    return this.cpsApiService.searchPageView(cpsSearch)
      .pipe(
        takeUntil(this.cancelSearchPageView$),
        map(response => {
          if (SharedChecker.isNorU(response?.content)) {
            this.nService.showWarningFixedAdm(new TextT('ERROR.PROGRAM-SET.PAGE-LIST-IS-NULL', 'cpsApiService.searchPageView'));
            return null;
          }

          return {...response,
            content: response.content
              .map((cpsvDTO: CncProgramSetViewDTO) => plainToInstance(CncProgramSetViewStore, cpsvDTO))
          };
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM-SET.PAGE-LIST-IS-ERROR'));
          return throwError(() => error);
        })
      );
  }
}
