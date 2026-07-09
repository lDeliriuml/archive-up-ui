import {ABaseSearch} from './a-base-search';
import {SortDirection} from './search.config';

export class BaseSearch extends ABaseSearch {
  constructor(sortColumn: string, sortDirection: SortDirection) {
    super();
    this.sortColumn = sortColumn;
    this.sortDirection = sortDirection;
  }
}
