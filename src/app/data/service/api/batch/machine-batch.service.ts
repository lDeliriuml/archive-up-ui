import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {MachineDTO} from '../../../model/dto/machine/machine-dto';

@Injectable({
  providedIn: 'root',
})
export class MachineBatchService extends ABatchService<MachineDTO> {
  constructor() {
    super(ControllerUrlEnum.MACHINE);
  }
}
