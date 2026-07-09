import {CncProgramDTO} from '../../dto/cnc-program/cnc-program-dto';

//управляющая программа (она входит в комплект)
export class CncProgramStore extends CncProgramDTO {
}
enum CncProgramFieldEnum {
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
  [CncProgramFieldEnum.ID, CncProgramFieldEnum.PROGRAMNAME, CncProgramFieldEnum.FILENAME,
    CncProgramFieldEnum.CERTIFICATEFILENAME, CncProgramFieldEnum.DESCRIPTION, CncProgramFieldEnum.CREATEDAT,
    CncProgramFieldEnum.MODIFIEDAT, CncProgramFieldEnum.VERSIONNUMBER, CncProgramFieldEnum.PROGRAMSETVERSIONID,
    CncProgramFieldEnum.ORIGINALFILENAME, CncProgramFieldEnum.ORIGINALCERTIFICATEFILENAME, CncProgramFieldEnum.FILEVERSIONID,
    CncProgramFieldEnum.CERTIFICATEFILEVERSIONID, CncProgramFieldEnum.DEVELOPMENTDATE, CncProgramFieldEnum.APPROVEMENTDATE,
    CncProgramFieldEnum.ESTIMATEDTIME];
