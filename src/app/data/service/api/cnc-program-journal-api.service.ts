import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {CncProgramJournalBatchService} from './batch/cnc-program-journal-batch.service';
import {CncProgramJournalCrudService} from './crud/cnc-program-journal-crud.service';
import {CncProgramJournalOtherService} from './other/cnc-program-journal-other.service';
import {CncProgramJournalSearchService} from './search/cnc-program-journal-search.service';
import {CncProgramJournalSearch} from '../../model/search/cnc-program-journal-search';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalApiService {
  private readonly crudService = inject(CncProgramJournalCrudService);
  private readonly batchService = inject(CncProgramJournalBatchService);
  private readonly searchService = inject(CncProgramJournalSearchService);
  private readonly otherService = inject(CncProgramJournalOtherService);

  searchPageView(s: CncProgramJournalSearch): Observable<any> {
    return  this.searchService.searchPageView(s);
  }
}
