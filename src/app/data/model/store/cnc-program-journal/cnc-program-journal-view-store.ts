import {CncProgramJournalViewDTO} from '../../dto/cnc-program-journal/cnc-program-journal-view-dto';
import {Expose, Transform} from 'class-transformer';
import {SrochnostEnum} from '../../dto/dto.config';

export class CncProgramJournalViewStore extends CncProgramJournalViewDTO {
  @Expose()
  @Transform(({obj}) => SrochnostEnum[obj.srochnost as keyof typeof SrochnostEnum])
  declare srochnost?: SrochnostEnum;
}

export enum CncProgramJournalViewFieldEnum {
  ID = "id",
  YEAR = "year",
  STATEID = "stateId",
  STATE = "state",
  SROCHNOST = "srochnost",
  DATEPOST = "datePost",
  SROK = "srok",
  DATEKON = "dateKon",
  DATEREG = "dateReg",
  SROKUPPLAN = "srokUpPlan",
  DATEVIP = "dateVip",
  GOS = "gos",
  IZDELIE = "izdelie",
  OBOZNDSE = "oboznDse",
  NAIMDSE = "naimDse",
  OBOZNOSN = "oboznOsn",
  NAIMOSN = "naimOsn",
  OBOZNTP = "oboznTp",
  NOMOPER = "nomOper",
  ZAKAZ = "zakaz",
  KODZATRAT = "kodZatrat",
  RAZRABID = "razrabId",
  RAZRAB = "razrab",
  MACHINEID = "machineId",
  MACHINE = "machine",
}
export const CNC_PROGRAM_JOURNAL_VIEW_FIELD_LIST= [
  CncProgramJournalViewFieldEnum.ID, CncProgramJournalViewFieldEnum.YEAR, CncProgramJournalViewFieldEnum.STATE,
  CncProgramJournalViewFieldEnum.SROCHNOST, CncProgramJournalViewFieldEnum.DATEPOST, CncProgramJournalViewFieldEnum.SROK,
  CncProgramJournalViewFieldEnum.DATEKON, CncProgramJournalViewFieldEnum.DATEREG, CncProgramJournalViewFieldEnum.SROKUPPLAN,
  CncProgramJournalViewFieldEnum.DATEVIP, CncProgramJournalViewFieldEnum.GOS, CncProgramJournalViewFieldEnum.IZDELIE,
  CncProgramJournalViewFieldEnum.OBOZNDSE, CncProgramJournalViewFieldEnum.NAIMDSE, CncProgramJournalViewFieldEnum.OBOZNOSN,
  CncProgramJournalViewFieldEnum.NAIMOSN, CncProgramJournalViewFieldEnum.OBOZNTP, CncProgramJournalViewFieldEnum.NOMOPER,
  CncProgramJournalViewFieldEnum.ZAKAZ, CncProgramJournalViewFieldEnum.KODZATRAT, CncProgramJournalViewFieldEnum.RAZRAB,
  CncProgramJournalViewFieldEnum.MACHINE
];

export const CNC_PROGRAM_JOURNAL_VIEW_TEH_FIELD_LIST = [
  CncProgramJournalViewFieldEnum.ID, CncProgramJournalViewFieldEnum.OBOZNDSE, CncProgramJournalViewFieldEnum.OBOZNOSN,
  CncProgramJournalViewFieldEnum.OBOZNTP, CncProgramJournalViewFieldEnum.NOMOPER, CncProgramJournalViewFieldEnum.MACHINE,
  CncProgramJournalViewFieldEnum.RAZRAB, CncProgramJournalViewFieldEnum.STATE, CncProgramJournalViewFieldEnum.YEAR,
  CncProgramJournalViewFieldEnum.SROCHNOST, CncProgramJournalViewFieldEnum.DATEPOST, CncProgramJournalViewFieldEnum.SROK,
  CncProgramJournalViewFieldEnum.DATEKON, CncProgramJournalViewFieldEnum.DATEREG, CncProgramJournalViewFieldEnum.SROKUPPLAN,
  CncProgramJournalViewFieldEnum.DATEVIP, CncProgramJournalViewFieldEnum.GOS, CncProgramJournalViewFieldEnum.IZDELIE,
  CncProgramJournalViewFieldEnum.NAIMDSE, CncProgramJournalViewFieldEnum.NAIMOSN, CncProgramJournalViewFieldEnum.ZAKAZ,
  CncProgramJournalViewFieldEnum.KODZATRAT
];
