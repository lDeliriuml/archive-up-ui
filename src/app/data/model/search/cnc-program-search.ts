import {ABaseSearch} from '../../../shared/model/search/a-base-search';
import {StatusEnum} from '../dto/dto.config';

export class CncProgramSearch extends ABaseSearch {
  id?: number;
  programName?: string;
  programSetId?: number;
  fileName?: string;
  fileId?: number;
  description?: string;
  certificateFileName?: string;
  certificateFileId?: number;
}
