import {Expose, Type} from 'class-transformer';
import {UserDTO} from './user/user-dto';
import {DepartmentDTO} from './department/department-dto';
import {MachineDTO} from './machine/machine-dto';
import {FileSavingRequestDTO} from './file-saving-request-dto';
import {IBase} from '../../../shared/model/dto/i-base';

export class CncProgramSetCreateDTO implements IBase {
  @Expose()
  journalEntryId?: number;//id записи комплекта в журнале уп
  @Expose()
  izdelie?: string;//изделие
  @Expose()
  oboznDse?: string;//обозначение дсе
  @Expose()
  naimDse?: string;//наименование дсе
  @Expose()
  oboznOsn?: string;//обозначение оснастки
  @Expose()
  naimOsn?: string;//наименование оснастки
  @Expose()
  oboznTp?: string;//обозначение тех процесса
  @Expose()
  nomOper?: string;//номер операции
  @Expose()
  zakaz?: string;//номер заказа
  @Expose()
  kodZatrat?: string;//код затрат
  @Expose()
  @Type(() => UserDTO)
  razrab?: UserDTO;//разработчик комплекта уп
  @Expose()
  @Type(() => MachineDTO)
  machine?: MachineDTO;//станок
  @Expose()
  @Type(() => DepartmentDTO)
  department?: DepartmentDTO;//отдел создания комплекта
  @Expose()
  description?: string;//описание
  @Expose()
  @Type(() => FileSavingRequestDTO)
  fileSavingRequests?: FileSavingRequestDTO[];//массив файлов
}
