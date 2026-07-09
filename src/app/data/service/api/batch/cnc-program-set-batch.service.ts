import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {CncProgramSetDTO} from '../../../model/dto/cnc-program-set/cnc-program-set-dto';
import {CncProgramSetViewDTO} from '../../../model/dto/cnc-program-set/cnc-program-set-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetBatchService extends ABatchService<CncProgramSetDTO | CncProgramSetViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_SET);
  }
}
