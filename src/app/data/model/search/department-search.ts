import {ABaseSearch} from '../../../shared/model/search/a-base-search';

export class DepartmentSearch extends ABaseSearch {
  // id?: number;// смысл поиска по id если есть findById
  name?: string;
  fullName?: string;
  directumCode?: number;
}
