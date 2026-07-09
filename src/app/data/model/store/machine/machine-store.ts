import {MachineDTO} from '../../dto/machine/machine-dto';
import {Expose, Transform} from 'class-transformer';

export class MachineStore extends MachineDTO {
  @Expose({toClassOnly: true})
  @Transform(({obj}) => `${obj.name} "${obj?.designation}"`)
  fullName?: string;

  override toString() {
    return this.fullName ?? '';
  }
}
