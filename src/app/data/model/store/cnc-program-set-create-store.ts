import {Expose, Type} from 'class-transformer';
import {CncProgramSetCreateDTO} from '../dto/cnc-program-set-create-dto';
import {UserStore} from './user/user-store';
import {MachineStore} from './machine/machine-store';
import {DepartmentStore} from './department/department-store';
import {FileSavingRequestStore} from './file-saving-request-store';

export class CncProgramSetCreateStore extends CncProgramSetCreateDTO {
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
  @Type(() => FileSavingRequestStore)
  declare fileSavingRequests?: FileSavingRequestStore[];//массив уп
}
