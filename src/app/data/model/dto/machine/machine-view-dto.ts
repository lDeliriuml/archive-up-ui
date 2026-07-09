import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose} from 'class-transformer';

export class MachineViewDTO extends ABase {
  @Expose()
  name?: string;
  @Expose()
  designation?: string;
  @Expose()
  sprOborudId?: number;
  @Expose()
  equipmentId?: number;
}
