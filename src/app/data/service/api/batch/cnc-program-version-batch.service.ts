import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {CncProgramVersionDTO} from '../../../model/dto/cnc-program-version/cnc-program-version-dto';
import {CncProgramVersionViewDTO} from '../../../model/dto/cnc-program-version/cnc-program-version-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramVersionBatchService extends ABatchService<CncProgramVersionDTO | CncProgramVersionViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_VERSION);
  }
}
