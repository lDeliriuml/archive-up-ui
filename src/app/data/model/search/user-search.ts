import {ABaseSearch} from '../../../shared/model/search/a-base-search';
import {Expose} from 'class-transformer';

export class UserSearch extends ABaseSearch {
  id?: number;
  email?: string;
  name1?: string;
  name2?: string;
  name3?: string;
  departmentId?: number;
  departmentName?: string;
  developer?: boolean;//флаг, что пользователь разработчик
  dismissed?: boolean;
  apUserId?: number;
  userId?: number;
}
