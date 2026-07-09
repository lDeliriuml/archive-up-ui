export const DELAY_TIME_DBLCLICK = 300;
export const LIST_IS_EMPTY = 'SHARED.TABLE.IS-EMPTY';

export type TableSize = typeof TABLE_SIZE[keyof  typeof  TABLE_SIZE];
export const TABLE_SIZE = {
  Small: 'table-sm',
  Normal: ''
} as const;

export type TableSearchType = typeof TABLE_SEARCH_TYPE[keyof  typeof  TABLE_SEARCH_TYPE];
export const TABLE_SEARCH_TYPE = {
  Inner: 'inner',
  Outer: 'outer'
} as const;

export type TablePageSize = typeof TABLE_PAGE_SIZE[keyof  typeof  TABLE_PAGE_SIZE];
export const TABLE_PAGE_SIZE = {
  Value5: 5,
  Value10: 10,
  Value20: 20,
  Value50: 50,
  Value100: 100,
  ValueAll: 65535
} as const;

export type TableFilterAction = typeof TABLE_FILTER_ACTION[keyof  typeof  TABLE_FILTER_ACTION];
export const TABLE_FILTER_ACTION = {
  Apply: 'apply',
  Clear: 'clear'
} as const;

export type TableFilterType = typeof TABLE_FILTER_TYPE[keyof  typeof  TABLE_FILTER_TYPE];
export const TABLE_FILTER_TYPE = {
  Date: 'date',
  Number: 'number',
  SelectMulti: 'selectMulti',
  SelectOne: 'selectOne',
  Text: 'text',
  Textarea: 'textarea',
  Auto: 'auto'
} as const;

export type TableFilterState = typeof TABLE_FILTER_STATE[keyof  typeof  TABLE_FILTER_STATE];
export const TABLE_FILTER_STATE = {
  IsSet: 'is set',
  NotSet: 'not set',
  Auto: 'auto',
  None: 'none'
} as const;
