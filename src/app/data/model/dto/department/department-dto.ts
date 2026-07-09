import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose} from 'class-transformer';

export class DepartmentDTO extends ABase {
  @Expose()
  name?: string;
  @Expose()
  fullName?: string;
  @Expose()
  directumCode?: number;
}
