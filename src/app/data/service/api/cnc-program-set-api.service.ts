import {inject, Injectable} from '@angular/core';
import {CncProgramSetStore} from '../../model/store/cnc-program-set/cnc-program-set-store';
import {map, Observable} from 'rxjs';
import {CncProgramSetCrudService} from './crud/cnc-program-set-crud.service';
import {CncProgramSetBatchService} from './batch/cnc-program-set-batch.service';
import {CncProgramSetSearchService} from './search/cnc-program-set-search.service';
import {CncProgramSetOtherService} from './other/cnc-program-set-other.service';
import {instanceToPlain, plainToInstance} from 'class-transformer';
import {CncProgramSetSearch} from '../../model/search/cnc-program-set-search';
import {CncProgramSetViewStore} from '../../model/store/cnc-program-set/cnc-program-set-view-store';
import {CncProgramSetDTO} from '../../model/dto/cnc-program-set/cnc-program-set-dto';
import {CncProgramSetCreateDTO} from '../../model/dto/cnc-program-set-create-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetApiService {
  private readonly crudService = inject(CncProgramSetCrudService);
  private readonly batchService = inject(CncProgramSetBatchService);
  private readonly searchService = inject(CncProgramSetSearchService);
  private readonly otherService = inject(CncProgramSetOtherService);

  createFD(fd: FormData): Observable<CncProgramSetDTO> {
    return this.otherService.createFD(fd);
  }
  read(id: number): Observable<CncProgramSetDTO> {
    return this.crudService.findById(id);
  }
  searchPageView(s: CncProgramSetSearch): Observable<any> {
    return  this.searchService.searchPageView(s);
  }

  delete(id: number): Observable<boolean> {
    return this.crudService.deleteById(id);
  }
  downloadAllFiles(id: number): Observable<any> {
    return this.otherService.downloadAllFiles(id);
  }
  downloadProgramFiles(id: number): Observable<any> {
    return this.otherService.downloadProgramFiles(id);
  }
  update(updateProgramSet: CncProgramSetDTO): Observable<CncProgramSetDTO> {
    return this.crudService.save(updateProgramSet);
  }


}
