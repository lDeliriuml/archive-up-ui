import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {CncProgramSetVersionDTO} from '../../../model/dto/cnc-program-set-version/cnc-program-set-version-dto';
import {CncProgramSetVersionViewDTO} from '../../../model/dto/cnc-program-set-version/cnc-program-set-version-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetVersionBatchService extends ABatchService<CncProgramSetVersionDTO | CncProgramSetVersionViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_SET_VERSION);
  }
}
