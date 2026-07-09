import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {CncProgramSetVersionDTO} from '../../../model/dto/cnc-program-set-version/cnc-program-set-version-dto';
import {CncProgramSetVersionViewDTO} from '../../../model/dto/cnc-program-set-version/cnc-program-set-version-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetVersionCrudService extends ACrudService<CncProgramSetVersionDTO | CncProgramSetVersionViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_SET_VERSION);
  }
}
