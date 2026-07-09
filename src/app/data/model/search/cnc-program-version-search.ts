import {ABaseSearch} from '../../../shared/model/search/a-base-search';

export class CncProgramVersionSearch extends ABaseSearch {
  id?: number;
  programId?: number;
  description?: string;
  developmentDateFrom?: Date;
  developmentDateTo?: Date;
  approvementDateFrom?: Date;
  approvementDateTo?: Date;
}
