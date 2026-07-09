import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose} from 'class-transformer';

export class DepartmentViewDTO extends ABase {
  @Expose()
  name?: string;
  @Expose()
  fullName?: string;
  @Expose()
  directumCode?: number;
}
