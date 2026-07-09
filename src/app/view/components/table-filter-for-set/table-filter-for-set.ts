import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
  signal, TemplateRef,
  untracked, viewChild
} from '@angular/core';
import {TextInput} from '../../../shared/view/components/text-input/text-input';
import {
  TABLE_FILTER_STATE,
  TABLE_FILTER_TYPE
} from '../../../shared/view/components/table/table.config';
import {NumberInput} from '../../../shared/view/components/number-input/number-input';
import {TableFilterStore} from '../../../shared/view/components/table/model/store/table-filter-store';
import {NgTemplateOutlet} from '@angular/common';
import {CncProgramSetSearch} from '../../../data/model/search/cnc-program-set-search';
import {SharedChecker} from '../../../shared/shared-constant.config';
import {SelectDate} from '../../../shared/view/components/select-date/select-date';

@Component({
  selector: 'app-table-filter-for-set',
  imports: [
    TextInput,
    NumberInput,
    NgTemplateOutlet,
    SelectDate
  ],
  templateUrl: './table-filter-for-set.html',
  styleUrl: './table-filter-for-set.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableFilterForSet {
  readonly uniqId = signal<string>(crypto.randomUUID());
  ddmNumber = viewChild<TemplateRef<any>>('ddmNumber');
  ddmText = viewChild<TemplateRef<any>>('ddmText');
  ddmTextArea = viewChild<TemplateRef<any>>('ddmTextArea');
  ddmDate = viewChild<TemplateRef<any>>('ddmDate');
  ddmSelectOne = viewChild<TemplateRef<any>>('ddmSelectOne');
  ddmSelectMulti = viewChild<TemplateRef<any>>('ddmSelectMulti');

  fieldList = input.required<string[]>();
  searchObject = input.required<CncProgramSetSearch>();
  tableFilterMap = input.required<Map<string, TableFilterStore>>();
  tableFilterMapChange = output<Map<string, TableFilterStore>>();



  constructor() {
    effect(() => {
      const tableFilterMap = new Map(this.tableFilterMap());
      let flagChange = false;
      let fieldList: string[] = [];
      let psSearch: CncProgramSetSearch = new CncProgramSetSearch(true);
      untracked(() => {
        fieldList = this.fieldList();
      })
      fieldList.forEach(field => {
        const tableFilter = tableFilterMap.get(field);
        if (SharedChecker.isNorU(tableFilter) || tableFilter?.tableFilterState === TABLE_FILTER_STATE.None) return;

        switch (tableFilter.tableFilterType) {
          case (TABLE_FILTER_TYPE.Number):
            if (SharedChecker.isNorU(tableFilter.template)) {
              tableFilter.template = this.ddmNumber();
              flagChange = true;
            }
            break;
          case (TABLE_FILTER_TYPE.Textarea):
            if (SharedChecker.isNorU(tableFilter.template)) {
              tableFilter.template = this.ddmTextArea();
              flagChange = true;
            }
            break;
            //todo дописать для других типов фильтра
          default:
            if (SharedChecker.isNorU(tableFilter.template)) {
              flagChange = this.initFilter(tableFilter, psSearch, field);
            }
            break;
        }
      });

      if (flagChange) {
        console.log(tableFilterMap);
        this.tableFilterMapChange.emit(tableFilterMap);
      }
    });
  }
  //инициализация фильтра
  initFilter(tableFilter: TableFilterStore, searchObject: CncProgramSetSearch & Record<string, any>, field: string) {
    if(!Object.keys(searchObject).find(key => SharedChecker.isEqual(key, field))) return false;


    tableFilter.tableFilterState = TABLE_FILTER_STATE.NotSet;
    if (SharedChecker.isNumber(searchObject[field])) {
      tableFilter.tableFilterType = TABLE_FILTER_TYPE.Number;
      tableFilter.template = this.ddmNumber();
      return true;
    }
    if (SharedChecker.isString(searchObject[field])) {
      tableFilter.tableFilterType = TABLE_FILTER_TYPE.Text;
      tableFilter.template = this.ddmText();
      return true;
    }
    if (SharedChecker.isDate(searchObject[field])) {
      tableFilter.tableFilterType = TABLE_FILTER_TYPE.Date;
      tableFilter.template = this.ddmDate();
      return true;
    }
    if (SharedChecker.isObject(searchObject[field])) {
      tableFilter.tableFilterType = TABLE_FILTER_TYPE.SelectOne;
      tableFilter.template = this.ddmSelectOne();
      return true;
    }
    if (SharedChecker.isArray(searchObject[field])) {
      tableFilter.tableFilterType = TABLE_FILTER_TYPE.SelectMulti;
      tableFilter.template = this.ddmSelectMulti();
      return true;
    }
    tableFilter.tableFilterType = TABLE_FILTER_TYPE.Text;
    tableFilter.template = this.ddmText();
    return true;
  }
  //изменение состояния фильтра
  changeState(fieldName: string, state: boolean) {
    const tableFilterMap = this.tableFilterMap();
    const tableFilter = tableFilterMap.get(fieldName);
    if (SharedChecker.isNorU(tableFilter)) return;

    const updateTableFilter = {...tableFilter,
      tableFilterState: state ? TABLE_FILTER_STATE.IsSet : TABLE_FILTER_STATE.NotSet};

    this.tableFilterMapChange.emit(new Map(tableFilterMap).set(fieldName, updateTableFilter));
  }

  protected readonly TABLE_FILTER_TYPE = TABLE_FILTER_TYPE;
  protected readonly TABLE_FILTER_STATE = TABLE_FILTER_STATE;
}
