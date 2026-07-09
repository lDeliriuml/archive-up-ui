import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';
import {SrochnostEnum} from '../dto.config';
import {UserDTO} from '../user/user-dto';
import {MachineDTO} from '../machine/machine-dto';
import {CncProgramJournalStateDTO} from '../cnc-program-journal-state/cnc-program-journal-state-dto';

export class CncProgramJournalDTO extends ABase {
  @Expose()
  year?: number;//год формирования уп
  @Expose()
  @Type(() => CncProgramJournalStateDTO)
  state?: CncProgramJournalStateDTO
  @Expose()
  srochnost?: SrochnostEnum;//срочность выполнения уп
  @Expose()
  @Type(() => Date)
  datePost?: Date;//дата поступления задачи в журнале уп
  @Expose()
  @Type(() => Date)
  srok?: Date;//дата, до которой надо выполнить задание в журнале уп (?)
  @Expose()
  @Type(() => Date)
  dateKon?: Date;//дата окончания задания в журнале уп
  @Expose()
  @Type(() => Date)
  dateReg?: Date;//дата регистрации задания в журнале уп
  @Expose()
  @Type(() => Date)
  srokUpPlan?: Date;//дата, до которой надо выполнить задание (?)
  @Expose()
  @Type(() => Date)
  dateVip?: Date;//дата выполнения задания в журнале уп
  @Expose()
  gos: boolean = false;//гос заказ или нет
  @Expose()
  izdelie?: string;//обозначение изделия (шифр экземпляра изделия)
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
  nPp?: number;//порядковый номер записи журнала уп
}
