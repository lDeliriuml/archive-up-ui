import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {CncProgramJournalStateCrudService} from './crud/cnc-program-journal-state-crud.service';
import {CncProgramJournalStateBatchService} from './batch/cnc-program-journal-state-batch.service';
import {CncProgramJournalStateSearchService} from './search/cnc-program-journal-state-search.service';
import {CncProgramJournalStateDTO} from '../../model/dto/cnc-program-journal-state/cnc-program-journal-state-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalStateApiService {
  private readonly crudService = inject(CncProgramJournalStateCrudService);
  private readonly batchService = inject(CncProgramJournalStateBatchService);
  private readonly searchService = inject(CncProgramJournalStateSearchService);


  //получить все статусы
  findAll(): Observable<CncProgramJournalStateDTO[]> {
    return this.batchService.findAll();
  }
}
