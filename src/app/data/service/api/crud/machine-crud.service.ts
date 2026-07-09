import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {MachineDTO} from '../../../model/dto/machine/machine-dto';
import {MachineViewDTO} from '../../../model/dto/machine/machine-view-dto';

@Injectable({
  providedIn: 'root',
})
export class MachineCrudService extends ACrudService<MachineDTO | MachineViewDTO> {
  constructor() {
    super(ControllerUrlEnum.MACHINE);
  }
}
