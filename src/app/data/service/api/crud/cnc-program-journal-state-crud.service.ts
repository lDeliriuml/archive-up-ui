import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {CncProgramJournalStateDTO} from '../../../model/dto/cnc-program-journal-state/cnc-program-journal-state-dto';
import {
  CncProgramJournalStateViewDTO
} from '../../../model/dto/cnc-program-journal-state/cnc-program-journal-state-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalStateCrudService extends ACrudService<CncProgramJournalStateDTO | CncProgramJournalStateViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_JOURNAL_STATE);
  }
}
