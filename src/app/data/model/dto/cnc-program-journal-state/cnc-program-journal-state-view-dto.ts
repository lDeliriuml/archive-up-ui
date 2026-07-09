import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose} from 'class-transformer';

export class CncProgramJournalStateViewDTO extends ABase {
  @Expose()
  name?: string;
}
