import {UserDTO} from '../../dto/user/user-dto';
import {Expose, Transform, Type} from 'class-transformer';
import {DepartmentStore} from '../department/department-store';
import {MachineStore} from '../machine/machine-store';

export class UserStore extends UserDTO {
  @Expose()
  @Type(() => DepartmentStore)
  declare department?: DepartmentStore;
  @Expose()
  @Type(() => MachineStore)
  declare availableMachines?: MachineStore[];

  @Expose({toClassOnly: true})
  @Transform(({obj}) => `${obj.name1} ${obj.name2 ?? ''} ${obj.name3 ?? ''}`)
  fullName?: string;
  @Expose({toClassOnly: true})
  @Transform(({obj}) => `${obj.name1} ${obj?.name2?.at(0).toUpperCase() ?? ''}.${obj?.name3?.at(0).toUpperCase() ?? ''}.`)
  fullShortName?: string;

  override toString() {
    return this.fullShortName ?? '';
  }
}
