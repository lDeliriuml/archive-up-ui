import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {CncProgramVersionDTO} from '../../../model/dto/cnc-program-version/cnc-program-version-dto';
import {CncProgramVersionViewDTO} from '../../../model/dto/cnc-program-version/cnc-program-version-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramVersionCrudService extends ACrudService<CncProgramVersionDTO | CncProgramVersionViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_VERSION);
  }
}
