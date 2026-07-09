import {ABaseSearch} from './model/search/a-base-search';

export const DEFAULT_APP_NAME = 'SHARED.APP.NAME';
export const DEFAULT_APP_VERSION = 'v.0.0.0';

export const DEFAULT_TOOLTIP_STATE = true;
export const DELAY_TIME_OPEN_FOR_TOOLTIP = 500;
export const DELAY_TIME_CLOSE_FOR_TOOLTIP = 70;

export const DELAY_TIME_SEARCH = 300;
export const DELAY_TIME_CHECK_RESIZE_WINDOWS = 300;

export const DEFAULT_ND = 'Нет данных';
export const DEFAULT_NT = 'Не требуется';
export enum EmptyInputEnum {
  NT = 'NT',
  ND = 'ND'
}

export class SharedChecker {
  static isBoolean(value: unknown): value is boolean {
    return typeof value === "boolean";
  }
  static isNull(value: unknown): value is null {
    return value === null;
  }
  static isUndefined(value: unknown): value is undefined {
    return value === undefined;
  }
  static isNorU(value: unknown): value is null | undefined {
    return this.isNull(value) || this.isUndefined(value);
  }
  static isNumber(value: unknown): value is number {
    return typeof value === "number" && !isNaN(value) && isFinite(value);
  }
  static isString(value: unknown): value is string {
    return typeof value === "string";
  }
  static isEmptyString(value: unknown): boolean {
    return this.isString(value) && value.trim().length === 0;
  }
  static isArray(value: unknown): value is any[] {
    return Array.isArray(value);
  }
  static isEmptyArray(value: unknown): boolean{
    return Array.isArray(value) && value.length === 0;
  }
  static isDate(value: unknown): value is Date {
    return value instanceof Date && !isNaN(value.getTime());
  }
  static isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && !this.isNull(value) && !this.isArray(value);
  }
  static isEmptyObject(value: unknown): boolean {
    return this.isObject(value) && Object.keys(value).length === 0;
  }
  static isEmpty(value: unknown): boolean {
    if (this.isNorU(value)) return true;
    if (this.isEmptyString(value)) return true;
    if (this.isEmptyArray(value)) return true;
    return this.isEmptyObject(value);
  }

  static isEqual(value1: any, value2: any): boolean {
    if(value1 === value2) return true;

    const value1IsEmpty = SharedChecker.isEmpty(value1);
    const value2IsEmpty = SharedChecker.isEmpty(value2);
    if (value1IsEmpty && value2IsEmpty) return true;//если оба пустые
    if (value1IsEmpty !== value2IsEmpty) return false;//если один пустой

    if (this.isString(value1) && this.isString(value2))//если оба строки
      return value1.trim() === value2.trim();

    if (this.isDate(value1) && this.isDate(value2))
      return value1.getTime() === value2.getTime();

    if(this.isArray(value1) && this.isArray(value2)) {
      if (value1.length !== value2.length) return false;
      return value1.every((item, index) => this.isEqual(item, value2[index]));
    }

    if(this.isObject(value1) && this.isObject(value2)) {
      const keys1List = Object.keys(value1);
      const keys2List = Object.keys(value2);
      if (keys1List.length !== keys2List.length) return false;
      return keys1List.every(key => keys2List.includes(key) && this.isEqual(value1[key], value2[key]));
    }

    return value1 === value2;//примитивные значения
  }
  //в объекте текущего фильтра не должно быть полей, которых нет в новом фильтре!
  static isEqualForFilter<S extends ABaseSearch>(currentFilter: S, newFilter: S): boolean {
    if (currentFilter === newFilter) return true;

    const keyList = Object.keys(currentFilter) as (keyof S)[];
    if (keyList.length !== Object.keys(newFilter).length) return false;
    return  keyList.every(key => this.isEqual(currentFilter[key], newFilter[key]));
  }
}
