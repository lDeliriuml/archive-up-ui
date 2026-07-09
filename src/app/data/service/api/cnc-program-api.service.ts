import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {CncProgramCrudService} from './crud/cnc-program-crud.service';
import {CncProgramBatchService} from './batch/cnc-program-batch.service';
import {CncProgramSearchService} from './search/cnc-program-search.service';
import {CncProgramOtherService} from './other/cnc-program-other.service';
import {CertificateContentDTO} from '../../model/dto/certificate-content-dto';
import {CncProgramDTO} from '../../model/dto/cnc-program/cnc-program-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramApiService {
  private readonly crudService = inject(CncProgramCrudService);
  private readonly batchService = inject(CncProgramBatchService);
  private readonly searchService = inject(CncProgramSearchService);
  private readonly otherService = inject(CncProgramOtherService);

  getProgramFileContent(id: number): Observable<string> {
    return  this.otherService.getProgramFileContent(id);
  }
  getCertificateContent(id: number): Observable<CertificateContentDTO> {
    return  this.otherService.getCertificateContent(id);
  }
  download(id: number): Observable<any> {
    return  this.otherService.download(id);
  }
  downloadCertificate(id: number): Observable<any> {
    return  this.otherService.downloadCertificate(id);
  }
  read(id: number): Observable<CncProgramDTO> {
    return this.crudService.findById(id);
  }
  update(updateProgram: CncProgramDTO): Observable<CncProgramDTO> {
    return this.crudService.save(updateProgram);
  }
}
