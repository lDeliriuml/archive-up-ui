import {environment} from '../environments/environment';

export const CURRENT_APP_VERSION = 'v.0.12.10';
export const DEFAULT_INSTRUCTION_TAB_NAME = 'InstructionStore CNCPArchive';
export const DEFAULT_INSTRUCTION_FILE_PATH = environment.frontendURL + '/public/files/InstructionCNCPArchive.pdf';

export const APP_NAME = 'APP.NAME'
export const LS_APP_NAME = 'cncparchive';
export const LS_APP_NAME_TEST = 'cncparchivetest';
export const LS_FONT_SIZE_AU = 'fsau';
export const LS_FONT_SIZE_AJU = 'fsaju';
export const LS_FILTER_PROGRAM_SET = 'fps';

export enum TabTypeEnum {
  UP = 'tabUP',
  HISTORY = 'tabHistory'
}
export enum FontSizeEnum {
  SMALL = 0,
  NORMAL = 1,
  HIGH = 2
}
export enum FileUpExtendEnum {
  JSON = '.json',
  MPF = '.mpf'
}
