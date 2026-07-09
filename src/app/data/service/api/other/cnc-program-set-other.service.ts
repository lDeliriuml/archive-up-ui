import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {ControllerUrlEnum} from '../../service.config';
import {Observable} from 'rxjs';
import {OtherUrlEnum} from './other.config';
import {CncProgramSetCreateDTO} from '../../../model/dto/cnc-program-set-create-dto';
import {CncProgramSetDTO} from '../../../model/dto/cnc-program-set/cnc-program-set-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetOtherService {
  private readonly httpClient = inject(HttpClient);
  private readonly controllerUrl = ControllerUrlEnum.PROGRAM_SET;

  createFD(fd: FormData): Observable<CncProgramSetDTO> {
    return this.httpClient.post<CncProgramSetDTO>(`${this.controllerUrl}${OtherUrlEnum.CREATE}`, fd);
  }
  downloadAllFiles(id: number): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD_ALL_FILES}`, id,
      {observe: 'response', responseType: 'blob' as 'json'});
  }
  downloadProgramFiles(id: number): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD_PROGRAM_FILES}`, id,
      {observe: 'response', responseType: 'blob' as 'json'});
  }






  createByParams(d: CncProgramSetCreateDTO): Observable<CncProgramSetDTO> {
    return this.httpClient.post<CncProgramSetDTO>(`${this.controllerUrl}${OtherUrlEnum.CREATE_BY_PARAMS}`, d);
  }
  saveFiles(): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.SAVE_FILES}`, null);
  }
  saveFilesByProgramSetId(fileData: any[]): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.SAVE_FILES_BY_PROGRAM_SET_ID}`, fileData);
  }
  loadTpData(): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.LOAD_TP_DATA}`, null);
  }
  loadJournalData(): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.LOAD_JOURNAL_DATA}`, null);
  }
  findByOboznTp(oboznTp: string): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.FIND_BY_OBOZN_TP}`, oboznTp);
  }
  findByOboznDse(oboznDse: string): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.FIND_BY_OBOZN_DSE}`, oboznDse);
  }
  findByIdAndVersionId(id: number, versionId: number): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.FIND_BY_ID_AND_VERSION_ID}`, {id: id, versionId: versionId});
  }


  downloadProgramFilesAsync(): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD_PROGRAM_FILES_ASYNC}`, null);
  }
  downloadAllFilesAsync(): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD_ALL_FILES_ASYNC}`, null);
  }
}
