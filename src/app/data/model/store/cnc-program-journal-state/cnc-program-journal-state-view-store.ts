import {CncProgramJournalStateViewDTO} from '../../dto/cnc-program-journal-state/cnc-program-journal-state-view-dto';

export class CncProgramJournalStateViewStore extends CncProgramJournalStateViewDTO {
}

export enum CncProgramJournalStateViewFieldEnum {
  ID = "id",
  NAME = "name"
}
export const CNC_PROGRAM_JOURNAL_STATE_VIEW_FIELD_LIST=
  [CncProgramJournalStateViewFieldEnum.ID, CncProgramJournalStateViewFieldEnum.NAME];
