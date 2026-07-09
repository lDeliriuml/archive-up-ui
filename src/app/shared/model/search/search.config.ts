import {TABLE_PAGE_SIZE} from '../../view/components/table/table.config';
import {SharedChecker} from '../../shared-constant.config';

export type SortDirection = typeof SORT_DIRECTION[keyof  typeof  SORT_DIRECTION];
export const SORT_DIRECTION = {
  Asc: 'asc',
  Desc: 'desc',
  Null: 'null'
} as const;

export const DEFAULT_PAGE_NUMBER = 0;
export const DEFAULT_PAGE_SIZE = TABLE_PAGE_SIZE.Value20;
export const DEFAULT_SORT_COLUMN = 'id';
export const DEFAULT_SORT_DIRECTION = SORT_DIRECTION.Desc;
export const DEFAULT_SORT_DIRECTION_INNER = SORT_DIRECTION.Asc;

export class SearchConfig {
  //сменить направление сортировки на следующий DESC->ASC->NULL
  static changeSortDirectionDAN(currentDirection: SortDirection): SortDirection {
    switch (currentDirection) {
      case SORT_DIRECTION.Asc: return SORT_DIRECTION.Null;
      case SORT_DIRECTION.Desc: return SORT_DIRECTION.Asc;
      default: return SORT_DIRECTION.Desc;
    }
  }
  //сменить направление сортировки на следующий ASC->DESC->NULL
  static changeSortDirectionADN(currentDirection: SortDirection): SortDirection {
    switch (currentDirection) {
      case SORT_DIRECTION.Asc: return SORT_DIRECTION.Desc;
      case SORT_DIRECTION.Desc: return SORT_DIRECTION.Null;
      default: return SORT_DIRECTION.Asc;
    }
  }
  //сортировать объекты по числовому или строковому полю
  static sortObjectsOnNumberOrStringField(objectList: any[], sortFieldName: string, sortDirection: SortDirection): any[] {
    if (SharedChecker.isEmptyArray(objectList)) return objectList;//если массив пуст - сразу выдаем пустой массив

    if (!Object.keys(objectList[0]).includes(sortFieldName)) return objectList;//если заданного поля нет среди полей в объекте, выдаем массив как есть

    let sortObjectList: any[];
    switch (sortDirection) {
      case SORT_DIRECTION.Asc:
        sortObjectList = objectList.sort((object1, object2) => {
          return typeof object1[sortFieldName] == 'number' ?
            object1[sortFieldName] - object2[sortFieldName] :
            object1[sortFieldName].localeCompare(object2[sortFieldName]);
        });
        break;
      case SORT_DIRECTION.Desc:
        sortObjectList = objectList.sort((object1, object2) => {
          return typeof object1[sortFieldName] == 'number' ?
            object2[sortFieldName] - object1[sortFieldName] :
            object2[sortFieldName].localeCompare(object1[sortFieldName]);
        });
        break;
      default:
        //если направления сортировки нет, то просто возвращаем обратно массив (или же надо отсортировать по умолчанию?)
        sortObjectList = objectList;
        break;
    }
    return sortObjectList;
  }
}
