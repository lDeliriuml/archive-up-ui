import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {CncProgramJournalStateDTO} from '../../../model/dto/cnc-program-journal-state/cnc-program-journal-state-dto';
import {
  CncProgramJournalStateViewDTO
} from '../../../model/dto/cnc-program-journal-state/cnc-program-journal-state-view-dto';
import {CncProgramJournalStateSearch} from '../../../model/search/cnc-program-journal-state-search';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalStateSearchService extends ASearchService<CncProgramJournalStateDTO | CncProgramJournalStateViewDTO, CncProgramJournalStateSearch> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_JOURNAL_STATE);
  }
}
