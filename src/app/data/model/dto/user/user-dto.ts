import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';
import {DepartmentDTO} from '../department/department-dto';
import {MachineDTO} from '../machine/machine-dto';

export class UserDTO extends ABase {
  @Expose()
  email?: string;
  @Expose()
  name1?: string;//фамилия
  @Expose()
  name2?: string;//имя
  @Expose()
  name3?: string;//отчество
  @Expose()
  developer?: boolean;//флаг, что пользователь разработчик
  @Expose()
  @Type(() => DepartmentDTO)
  department?: DepartmentDTO;
  @Expose()
  dismissed?: boolean;
  @Expose()
  apUserId?: number;
  @Expose()
  @Type(() => MachineDTO)
  availableMachines?: MachineDTO[];
}
