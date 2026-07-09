import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {CncProgramJournalStateDTO} from '../../../model/dto/cnc-program-journal-state/cnc-program-journal-state-dto';
import {
  CncProgramJournalStateViewDTO
} from '../../../model/dto/cnc-program-journal-state/cnc-program-journal-state-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalStateBatchService extends ABatchService<CncProgramJournalStateDTO | CncProgramJournalStateViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_JOURNAL_STATE);
  }
}
