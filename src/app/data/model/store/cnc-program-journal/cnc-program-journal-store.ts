import {CncProgramJournalDTO} from '../../dto/cnc-program-journal/cnc-program-journal-dto';
import {Expose, Transform, Type} from 'class-transformer';
import {UserStore} from '../user/user-store';
import {MachineStore} from '../machine/machine-store';
import {CncProgramJournalStateStore} from '../cnc-program-journal-state/cnc-program-journal-state-store';
import {SrochnostEnum} from '../../dto/dto.config';

export class CncProgramJournalStore extends CncProgramJournalDTO {
  @Expose()
  @Type(() => CncProgramJournalStateStore)
  declare state?: CncProgramJournalStateStore;//станок
  @Expose()
  @Transform(({obj}) => SrochnostEnum[obj.srochnost as keyof typeof SrochnostEnum])
  declare srochnost?: SrochnostEnum;
  @Expose()
  @Type(() => UserStore)
  declare razrab?: UserStore;//разработчик комплекта уп
  @Expose()
  @Type(() => MachineStore)
  declare machine?: MachineStore;//станок
}
