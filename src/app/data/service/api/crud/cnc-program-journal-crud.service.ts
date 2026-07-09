import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {CncProgramJournalDTO} from '../../../model/dto/cnc-program-journal/cnc-program-journal-dto';
import {CncProgramJournalViewDTO} from '../../../model/dto/cnc-program-journal/cnc-program-journal-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalCrudService extends ACrudService<CncProgramJournalDTO | CncProgramJournalViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_JOURNAL);
  }
}
