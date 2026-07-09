import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose} from 'class-transformer';

export class UserViewDTO extends ABase {
  @Expose()
  email?: string;
  @Expose()
  name1?: string;//фамилия
  @Expose()
  name2?: string;//имя
  @Expose()
  name3?: string;//отчество
  @Expose()
  departmentId?: number;
  @Expose()
  departmentName?: string;
  @Expose()
  developer?: boolean;//флаг, что пользователь разработчик
  @Expose()
  dismissed?: boolean;
  @Expose()
  apUserId?: number;
}
