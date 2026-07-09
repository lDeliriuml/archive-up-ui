import {CncProgramSetDTO} from '../../dto/cnc-program-set/cnc-program-set-dto';
import {Expose, Transform, Type} from 'class-transformer';
import {UserStore} from '../user/user-store';
import {MachineStore} from '../machine/machine-store';
import {DepartmentStore} from '../department/department-store';
import {CncProgramStore} from '../cnc-program/cnc-program-store';
import {SrochnostEnum, StatusEnum} from '../../dto/dto.config';

export class CncProgramSetStore extends CncProgramSetDTO {
  @Expose()
  @Transform(({obj}) => StatusEnum[obj.status as keyof typeof StatusEnum])
  declare status?: StatusEnum;
  @Expose()
  @Type(() => UserStore)
  declare razrab?: UserStore;//разработчик комплекта уп
  @Expose()
  @Type(() => MachineStore)
  declare machine?: MachineStore;//станок
  @Expose()
  @Type(() => DepartmentStore)
  declare department?: DepartmentStore;//отдел создания комплекта
  @Expose()
  @Type(() => CncProgramStore)
  declare programs?: CncProgramStore[];//массив уп
}
