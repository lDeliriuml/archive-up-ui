import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {CncProgramDTO} from '../../../model/dto/cnc-program/cnc-program-dto';
import {CncProgramViewDTO} from '../../../model/dto/cnc-program/cnc-program-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramCrudService extends ACrudService<CncProgramDTO | CncProgramViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM);
  }
}
