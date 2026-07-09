import {ABaseSearch} from '../../../shared/model/search/a-base-search';
import {StatusEnum} from '../dto/dto.config';

export class CncProgramSetSearch extends ABaseSearch {
  id?: number;
  izdelie?: string;
  oboznDse?: string;
  naimDse?: string;
  oboznOsn?: string;
  naimOsn?: string;
  oboznTp?: string;
  nomOper?: string;
  oboznDseOrOsn?: string;
  naimDseOrOsn?: string;
  zakaz?: string;
  kodZatrat?: string;
  machineId?: number;
  machineObozn?: string;
  departmentId?: number;
  departmentName?: string;
  description?: string;
  status?: StatusEnum;
  journalEntryId?: number;
  razrabId?: number;
  razrabName?: string;
  fileName?: string;
  createdAt?: Date;

  constructor(initDefault: boolean = false) {
    super();
    if (initDefault) {
      this.id = 0;
      this.izdelie = '';
      this.oboznDse = '';
      this.naimDse = '';
      this.oboznOsn = '';
      this.naimOsn = '';
      this.oboznTp = '';
      this.nomOper = '';
      this.oboznDseOrOsn = '';
      this.naimDseOrOsn = '';
      this.zakaz = '';
      this.kodZatrat = '';
      this.machineId = 0;
      this.machineObozn = '';
      this.departmentId = 0;
      this.departmentName = '';
      this.description = '';
      this.status = StatusEnum.CANCELLED;
      this.journalEntryId = 0;
      this.razrabId = 0;
      this.razrabName = '';
      this.fileName = '';
      this.createdAt = new Date();
    }
  }
}
