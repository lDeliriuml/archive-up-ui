import {Expose, Type} from "class-transformer";
import { ABase } from "../../../shared/model/dto/a-base";
import {MachineDTO} from './machine/machine-dto';
import {DepartmentDTO} from './department/department-dto';
import {StatusEnum} from './dto.config';
import {UserDTO} from './user/user-dto';
import {FileSavingRequestDTO} from './file-saving-request-dto';

export class CncProgramSetSavingDTO extends ABase {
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
  @Type(() => MachineDTO)
  machine?: MachineDTO;//станок
  @Expose()
  @Type(() => DepartmentDTO)
  department?: DepartmentDTO;//отдел создания комплекта
  @Expose()
  description?: string;//описание

  //зависит от версии
  @Expose()
  versionId?: number;//id версии
  @Expose()
  status?: StatusEnum;//статус
  @Expose()
  journalEntryId?: number;//id записи комплекта в журнале уп
  @Expose()
  @Type(() => UserDTO)
  razrab?: UserDTO;//разработчик комплекта уп
  @Expose()
  @Type(() => FileSavingRequestDTO)
  fileSavingRequests?: FileSavingRequestDTO[];
}
