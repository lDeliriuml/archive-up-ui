import {ABaseSearch} from '../../../shared/model/search/a-base-search';

export class MachineSearch extends ABaseSearch {
  // id?: number;// смысл поиска по id если есть findById
  name?: string;
  designation?: string;
  sprOborudId?: number;
  equipmentId?: number;
}
