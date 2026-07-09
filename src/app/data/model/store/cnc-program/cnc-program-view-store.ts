import {CncProgramViewDTO} from '../../dto/cnc-program/cnc-program-view-dto';
import {CncProgramSetViewFieldEnum} from '../cnc-program-set/cnc-program-set-view-store';

//управляющая программа (она входит в комплект)
export class CncProgramViewStore extends CncProgramViewDTO {
}
enum CncProgramViewFieldEnum {
  ID = "id",
  PROGRAMSETID = "programSetId",
  PROGRAMNAME = "programName",
  FILENAME = "fileName",
  FILEID = "fileId",
  CERTIFICATEFILENAME = "certificateFileName",
  CERTIFICATEFILEID = "certificateFileId",
  DESCRIPTION = "description",
  CREATEDAT = "createdAt",
  MODIFIEDAT = "modifiedAt",

  VERSIONID = "versionId",
  VERSIONNUMBER = "versionNumber",
  PROGRAMSETVERSIONID = "programSetVersionId",
  ORIGINALFILENAME = "originalFileName",
  ORIGINALCERTIFICATEFILENAME = "originalCertificateFileName",
  FILEVERSIONID = "fileVersionId",
  CERTIFICATEFILEVERSIONID = "certificateFileVersionId",
  DEVELOPMENTDATE = "developmentDate",
  APPROVEMENTDATE = "approvementDate",
  ESTIMATEDTIME = "estimatedTime"
}
export const CNC_PROGRAM_VIEW_FIELD_LIST=
  [CncProgramViewFieldEnum.ID, CncProgramViewFieldEnum.PROGRAMNAME, CncProgramViewFieldEnum.FILENAME,
    CncProgramViewFieldEnum.CERTIFICATEFILENAME, CncProgramViewFieldEnum.DESCRIPTION, CncProgramViewFieldEnum.CREATEDAT,
    CncProgramViewFieldEnum.MODIFIEDAT, CncProgramViewFieldEnum.VERSIONNUMBER, CncProgramViewFieldEnum.ORIGINALFILENAME,
    CncProgramViewFieldEnum.ORIGINALCERTIFICATEFILENAME, CncProgramViewFieldEnum.DEVELOPMENTDATE, CncProgramViewFieldEnum.APPROVEMENTDATE,
    CncProgramViewFieldEnum.ESTIMATEDTIME];

export const CNC_PROGRAM_VIEW_OPER_TEH_FIELD_LIST = [
  CncProgramViewFieldEnum.ID, CncProgramViewFieldEnum.PROGRAMNAME, CncProgramViewFieldEnum.MODIFIEDAT,
  CncProgramViewFieldEnum.ESTIMATEDTIME, CncProgramViewFieldEnum.VERSIONNUMBER, CncProgramViewFieldEnum.DESCRIPTION
];
export const CNC_PROGRAM_VIEW_OPER_TEH_CARD_FIELD_LIST = [
  CncProgramViewFieldEnum.ID, CncProgramViewFieldEnum.PROGRAMNAME, CncProgramViewFieldEnum.MODIFIEDAT,
  CncProgramViewFieldEnum.ESTIMATEDTIME, CncProgramViewFieldEnum.VERSIONNUMBER, CncProgramViewFieldEnum.DESCRIPTION,
  CncProgramViewFieldEnum.FILENAME, CncProgramViewFieldEnum.CERTIFICATEFILENAME, CncProgramViewFieldEnum.CREATEDAT,
  CncProgramViewFieldEnum.ORIGINALFILENAME, CncProgramViewFieldEnum.ORIGINALCERTIFICATEFILENAME, CncProgramViewFieldEnum.DEVELOPMENTDATE,
  CncProgramViewFieldEnum.APPROVEMENTDATE
];
