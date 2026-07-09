import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ControllerUrlEnum} from '../../service.config';
import {Observable} from 'rxjs';
import {OtherUrlEnum} from './other.config';
import {CncProgramSetFileSavingRequestDTO} from '../../../model/dto/cnc-program-set-file-saving-request-dto';
import {CncProgramDTO} from '../../../model/dto/cnc-program/cnc-program-dto';
import {CertificateContentDTO} from '../../../model/dto/certificate-content-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramOtherService {
  private readonly httpClient = inject(HttpClient);
  private readonly controllerUrl = ControllerUrlEnum.PROGRAM;

  getProgramFileContent(id: number): Observable<string> {
    return this.httpClient.post<string>(`${this.controllerUrl}${OtherUrlEnum.GET_PROGRAM_FILE_CONTENT}`, id,
      {responseType: 'text' as 'json'});
  }
  getCertificateContent(id: number): Observable<CertificateContentDTO> {
    return this.httpClient.post<CertificateContentDTO>(`${this.controllerUrl}${OtherUrlEnum.GET_CERTIFICATE_CONTENT}`, id);
  }
  download(id: number): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD}`, id,
      {observe: 'response', responseType: 'blob' as 'json'});
  }
  downloadCertificate(id: number): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD_CERTIFICATE}`, id,
      {observe: 'response', responseType: 'blob' as 'json'});
  }






  findByName(name: string): Observable<CncProgramDTO> {
    return this.httpClient.post<CncProgramDTO>(`${this.controllerUrl}${OtherUrlEnum.FIND_BY_NAME}`, name);
  }
  saveFile(): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.SAVE_FILE}`, null);
  }
  saveFileByProgramSetId(fileData: CncProgramSetFileSavingRequestDTO): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.SAVE_FILE_BY_PROGRAM_SET_ID}`, fileData);
  }
  findByIdAndVersionId(id: number, versionId: number): Observable<CncProgramDTO> {
    return this.httpClient.post<CncProgramDTO>(`${this.controllerUrl}${OtherUrlEnum.FIND_BY_ID_AND_VERSION_ID}`, {id: id, versionId: versionId});
  }
  findByFileName(fileName: string): Observable<CncProgramDTO> {
    return this.httpClient.post<CncProgramDTO>(`${this.controllerUrl}${OtherUrlEnum.FIND_BY_FILE_NAME}`, fileName);
  }
  downloadAsync(): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD_ASYNC}`, null);
  }
  downloadCertificateAsync(): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.controllerUrl}${OtherUrlEnum.DOWNLOAD_CERTIFICATE_ASYNC}`, null);
  }
}
