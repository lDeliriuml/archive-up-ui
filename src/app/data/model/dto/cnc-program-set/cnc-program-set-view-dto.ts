import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';
import {CncProgramViewDTO} from '../cnc-program/cnc-program-view-dto';
import {StatusEnum} from '../dto.config';

export class CncProgramSetViewDTO extends ABase {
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
  machineId?: number;//id станка
  @Expose()
  machineObozn?: string;//станок
  @Expose()
  departmentId?: number;//id отдела создания комплекта
  @Expose()
  departmentName?: string;//отдел создания комплекта
  @Expose()
  description?: string;//описание
  @Expose()
  @Type(() => Date)
  createdAt?: Date ;//дата создания комплекта в бд архива уп
  @Expose()
  @Type(() => Date)
  modifiedAt?: Date ;//дата изменения комплекта в бд архива уп

  //зависит от версии
  @Expose()
  versionId?: number;//id версии
  @Expose()
  versionNumber?: number;//номер версии
  @Expose()
  status?: StatusEnum;//статус
  @Expose()
  journalEntryId?: number;//id записи комплекта в журнале уп
  @Expose()
  razrabId?: number;//id разработчика комплекта уп
  @Expose()
  razrabName?: string;//разработчик комплекта уп
  @Expose()
  @Type(() => CncProgramViewDTO)
  programs?: CncProgramViewDTO[];//массив уп
}
