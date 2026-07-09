import {CncProgramSetViewDTO} from '../../dto/cnc-program-set/cnc-program-set-view-dto';
import {Expose, Transform, Type} from 'class-transformer';
import {CncProgramViewStore} from '../cnc-program/cnc-program-view-store';
import {SrochnostEnum, StatusEnum} from '../../dto/dto.config';

export class CncProgramSetViewStore extends CncProgramSetViewDTO {
  @Expose()
  @Transform(({obj}) => StatusEnum[obj.status as keyof typeof StatusEnum])
  declare status?: StatusEnum;
  @Expose()
  @Type(() => CncProgramViewStore)
  declare programs?: CncProgramViewStore[];//массив уп
}

export enum CncProgramSetViewFieldEnum {
  ID = "id",
  IZDELIE = "izdelie",
  OBOZNDSE = "oboznDse",
  NAIMDSE = "naimDse",
  OBOZNOSN = "oboznOsn",
  NAIMOSN = "naimOsn",
  OBOZNTP = "oboznTp",
  NOMOPER = "nomOper",
  ZAKAZ = "zakaz",
  KODZATRAT = "kodZatrat",
  MACHINEID = "machineId",
  MACHINEOBOZN = "machineObozn",
  DEPARTMENTID = "departmentId",
  DEPARTMENTNAME = "departmentName",
  DESCRIPTION = "description",
  CREATEDAT = "createdAt",
  MODIFIEDAT = "modifiedAt",

  VERSIONID = "versionId",
  VERSIONNUMBER = "versionNumber",
  STATUS = "status",
  JOURNALENTRYID = "journalEntryId",
  RAZRABID = "razrabId",
  RAZRABNAME = "razrabName",
  PROGRAMS = "programs"
}
export const CNC_PROGRAM_SET_VIEW_FIELD_LIST=
  [CncProgramSetViewFieldEnum.ID, CncProgramSetViewFieldEnum.IZDELIE, CncProgramSetViewFieldEnum.OBOZNDSE,
    CncProgramSetViewFieldEnum.NAIMDSE, CncProgramSetViewFieldEnum.OBOZNOSN, CncProgramSetViewFieldEnum.NAIMOSN,
    CncProgramSetViewFieldEnum.OBOZNTP, CncProgramSetViewFieldEnum.NOMOPER, CncProgramSetViewFieldEnum.ZAKAZ,
    CncProgramSetViewFieldEnum.KODZATRAT, CncProgramSetViewFieldEnum.MACHINEOBOZN, CncProgramSetViewFieldEnum.DEPARTMENTNAME,
    CncProgramSetViewFieldEnum.DESCRIPTION, CncProgramSetViewFieldEnum.CREATEDAT, CncProgramSetViewFieldEnum.MODIFIEDAT,
    CncProgramSetViewFieldEnum.VERSIONNUMBER, CncProgramSetViewFieldEnum.STATUS, CncProgramSetViewFieldEnum.JOURNALENTRYID,
    CncProgramSetViewFieldEnum.RAZRABNAME
  ];

export const CNC_PROGRAM_SET_VIEW_OPER_TEH_FIELD_LIST = [
  CncProgramSetViewFieldEnum.ID, CncProgramSetViewFieldEnum.OBOZNDSE, CncProgramSetViewFieldEnum.OBOZNOSN,
  CncProgramSetViewFieldEnum.OBOZNTP, CncProgramSetViewFieldEnum.NOMOPER, CncProgramSetViewFieldEnum.MACHINEOBOZN,
  CncProgramSetViewFieldEnum.RAZRABNAME, CncProgramSetViewFieldEnum.DESCRIPTION
];
