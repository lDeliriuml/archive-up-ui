import {CncProgramJournalStateDTO} from '../../dto/cnc-program-journal-state/cnc-program-journal-state-dto';

export class CncProgramJournalStateStore extends CncProgramJournalStateDTO {
  override toString() {
    return this.name ?? '';
  }
}
