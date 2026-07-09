export enum OtherUrlEnum {
  //user, machine, department
  LOAD = "load",
  LOAD_ALL = "load-all",
  GET_CURRENT_USER = "get-current-user",
  //cnc-program
  SAVE_FILE = "save-file",
  SAVE_FILE_BY_PROGRAM_SET_ID = "save-file-by-program-set-id",
  FIND_BY_NAME = "find-by-name",
  FIND_BY_ID_AND_VERSION_ID = "find-by-id-and-version-id",
  FIND_BY_FILE_NAME = "find-by-file-name",
  DOWNLOAD = "download",
  DOWNLOAD_CERTIFICATE = "download-certificate",
  DOWNLOAD_ASYNC = "async/download",
  DOWNLOAD_CERTIFICATE_ASYNC = "async/download-certificate",
  GET_PROGRAM_FILE_CONTENT = "get-program-file-content",
  GET_CERTIFICATE_CONTENT = "get-certificate-content",
  //cnc-program-set
  CREATE = "create",
  CREATE_BY_PARAMS = "create-by-params",
  SAVE_FILES = "save-files",
  SAVE_FILES_BY_PROGRAM_SET_ID = "save-file-by-program-set-id",
  LOAD_TP_DATA = "load-tp-data",
  LOAD_JOURNAL_DATA = "load-journal-data",
  FIND_BY_OBOZN_TP = "find-by-obozn-tp",
  FIND_BY_OBOZN_DSE = "find-by-obozn-dse",
  // FIND_BY_ID_AND_VERSION_ID = "find-by-id-and-version-id",
  DOWNLOAD_PROGRAM_FILES = "download-program-files",
  DOWNLOAD_ALL_FILES = "download-all-files",
  DOWNLOAD_PROGRAM_FILES_ASYNC = "async/download-program-files",
  DOWNLOAD_ALL_FILES_ASYNC = "async/download-all-files",
  //cnc-program-journal
  FIND_BY_PROGRAM_SET = "find-by-program-set",
}
