import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {CncProgramJournalDTO} from '../../../model/dto/cnc-program-journal/cnc-program-journal-dto';
import {CncProgramJournalViewDTO} from '../../../model/dto/cnc-program-journal/cnc-program-journal-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalBatchService extends ABatchService<CncProgramJournalDTO | CncProgramJournalViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_JOURNAL);
  }
}
