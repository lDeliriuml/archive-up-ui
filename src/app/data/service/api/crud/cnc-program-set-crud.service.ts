import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {CncProgramSetDTO} from '../../../model/dto/cnc-program-set/cnc-program-set-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetCrudService extends ACrudService<CncProgramSetDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_SET);
  }
}
