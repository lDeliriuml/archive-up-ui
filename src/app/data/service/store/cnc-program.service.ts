import {inject, Injectable} from '@angular/core';
import {NotificationService} from '../../../shared/view/components/notifications/notification.service';
import {CncProgramApiService} from '../api/cnc-program-api.service';
import {catchError, map, Observable, of} from 'rxjs';
import {instanceToPlain, plainToInstance} from 'class-transformer';
import {CertificateContentDTO} from '../../model/dto/certificate-content-dto';
import {CertificateContentStore} from '../../model/store/certificate-content-store';
import {CncProgramStore} from '../../model/store/cnc-program/cnc-program-store';
import {TextT} from '../../../shared/translate/translate.config';
import {SharedChecker} from '../../../shared/shared-constant.config';

@Injectable({
  providedIn: 'root',
})
export class CncProgramService {
  private readonly nService = inject(NotificationService);
  private readonly cpApiService = inject(CncProgramApiService);

  //получить данные об УП
  read(id: number): Observable<CncProgramStore | null> {
    return this.cpApiService.read(id)
      .pipe(
        map(cpDTO => {
          if (SharedChecker.isNorU(cpDTO)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM.IS-NULL', id));
            return null;
          }

          return plainToInstance(CncProgramStore, cpDTO);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM.IS-ERROR', id));
          return of(null);
        })
      );
  }

  //получить содержимое файла УП
  getProgramFileContent(id: number, fileName: string = ''): Observable<string | null> {
    const fileNameOrId = SharedChecker.isEmptyString(fileName.trim()) ? id : fileName;
    return this.cpApiService.getProgramFileContent(id)
      .pipe(
        map(pfContent => {
          if (SharedChecker.isNorU(pfContent)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM.FILE-CONTENT-IS-NULL', fileNameOrId));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM.IS-DOWNLOAD-CONTENT', fileNameOrId));
          return pfContent;
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM.FILE-CONTENT-IS-ERROR', fileNameOrId));
          return of(null);
        })
      );
  }

  //получить содержимое сертификата УП
  getCertificateContent(id: number, fileName: string = ''): Observable<CertificateContentDTO | null> {
    const fileNameOrId = SharedChecker.isEmptyString(fileName.trim()) ? id : fileName;
    return this.cpApiService.getCertificateContent(id)
      .pipe(
        map(ccDTO => {
          if (SharedChecker.isNorU(ccDTO)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM.CERTIFICATE-CONTENT-IS-NULL', fileNameOrId));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM.IS-DOWNLOAD-CONTENT', fileNameOrId));
          return plainToInstance(CertificateContentStore, ccDTO)
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM.CERTIFICATE-CONTENT-IS-ERROR', fileNameOrId));
          return of(null);
        })
      );
  }

  //получить файл УП
  download(id: number, fileName: string = ''): Observable<any> {
    const fileNameOrId = SharedChecker.isEmptyString(fileName.trim()) ? id : fileName;
    return this.cpApiService.download(id)
      .pipe(
        map(downloadFile => {
          if (SharedChecker.isNorU(downloadFile)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM.DOWNLOAD-FILE-IS-NULL', fileNameOrId));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM.IS-DOWNLOAD', fileNameOrId));
          return downloadFile;
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM.DOWNLOAD-FILE-IS-ERROR', fileNameOrId));
          return of(null);
        })
      );
  }

  //получить файл УП
  downloadCertificate(id: number, fileName: string = ''): Observable<any> {
    const fileNameOrId = SharedChecker.isEmptyString(fileName.trim()) ? id : fileName;
    return this.cpApiService.downloadCertificate(id)
      .pipe(
        map(downloadCertificate => {
          if (SharedChecker.isNorU(downloadCertificate)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM.DOWNLOAD-CERTIFICATE-IS-NULL', fileNameOrId));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM.IS-DOWNLOAD', fileNameOrId));
          return downloadCertificate;
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM.DOWNLOAD-CERTIFICATE-IS-ERROR', fileNameOrId));
          return of(null);
        })
      );
  }

  //обновить УП
  update(updateProgram: CncProgramStore): Observable<CncProgramStore | null> {
    return this.cpApiService.update(instanceToPlain(updateProgram))
      .pipe(
        map(cpDTO => {
          if (SharedChecker.isNorU(cpDTO)) {
            this.nService.showNegativeFixedAdm(new TextT('ERROR.PROGRAM.UPDATE-IS-NULL', updateProgram.programName));
            return null;
          }

          this.nService.showPositive(new TextT('DIALOG.PROGRAM.IS-UPDATE', updateProgram.programName));
          return plainToInstance(CncProgramStore, cpDTO);
        }),
        catchError(error => {
          console.warn(error);
          //todo тут надо вызвать errorService и передать туда class ErrorConfig (или как-то так) и вывести ошибку так, как надо
          this.nService.showNegativeFixed(new TextT('ERROR.PROGRAM.UPDATE-IS-ERROR', updateProgram.programName));
          return of(null);
        })
      );
  }
}
