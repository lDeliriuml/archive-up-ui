import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose} from 'class-transformer';

export class CncProgramJournalStateDTO extends ABase {
  @Expose()
  name?: string;
}
