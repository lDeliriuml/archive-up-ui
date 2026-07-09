import {ABaseSearch} from '../../../shared/model/search/a-base-search';
import {SrochnostEnum} from '../dto/dto.config';

export class CncProgramJournalSearch extends ABaseSearch {
  id?: number;
  year?: number;
  stateId?: number;
  state?: string;
  srochnost?: SrochnostEnum;
  datePost?: Date;
  srok?: Date;
  dateKon?: Date;
  dateReg?: Date;
  srokUpPlan?: Date;
  dateVip?: Date;
  gos?: boolean;
  izdelie?: string;
  oboznDse?: string;
  naimDse?: string;
  oboznOsn?: string;
  naimOsn?: string;
  oboznTp?: string;
  nomOper?: string;
  zakaz?: string;
  kodZatrat?: string;
  razrabId?: number;
  razrab?: string;
  machineId?: number;
  machine?: string;
  nPp?: number;
}
