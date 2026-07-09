import {TABLE_FILTER_STATE, TABLE_FILTER_TYPE, TableFilterState, TableFilterType} from '../../table.config';
import {TemplateRef} from '@angular/core';

export class TableFilterStore {
  fieldName: string;
  tableFilterState: TableFilterState;
  tableFilterType: TableFilterType;
  template?: TemplateRef<any>;
  data: any;

  constructor(fieldName: string, tableFilterState: TableFilterState = TABLE_FILTER_STATE.Auto, tableFilterType: TableFilterType = TABLE_FILTER_TYPE.Auto) {
    this.fieldName = fieldName;
    this.tableFilterState = tableFilterState;
    this.tableFilterType = tableFilterType;
  }
}
