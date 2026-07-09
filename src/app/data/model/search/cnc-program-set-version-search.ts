import {ABaseSearch} from '../../../shared/model/search/a-base-search';
import {StatusEnum} from '../dto/dto.config';

export class CncProgramSetVersionSearch extends ABaseSearch {
  id?: number;
  programSetId?: number;
  status?: StatusEnum;
  journalEntryId?: number;//id записи комплекта в журнале уп
  razrabId?: number;//id разработчика
  razrabName?: string;//разработчик
  description?: string;
}
