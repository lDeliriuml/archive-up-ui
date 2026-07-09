import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {CncProgramJournalDTO} from '../../../model/dto/cnc-program-journal/cnc-program-journal-dto';
import {CncProgramJournalViewDTO} from '../../../model/dto/cnc-program-journal/cnc-program-journal-view-dto';
import {CncProgramJournalSearch} from '../../../model/search/cnc-program-journal-search';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalSearchService extends ASearchService<CncProgramJournalDTO | CncProgramJournalViewDTO, CncProgramJournalSearch> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_JOURNAL);
  }
}
