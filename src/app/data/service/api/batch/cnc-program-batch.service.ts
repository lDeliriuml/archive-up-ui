import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {CncProgramDTO} from '../../../model/dto/cnc-program/cnc-program-dto';
import {CncProgramViewDTO} from '../../../model/dto/cnc-program/cnc-program-view-dto';

@Injectable({
  providedIn: 'root',
})
export class CncProgramBatchService extends ABatchService<CncProgramDTO | CncProgramViewDTO> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM);
  }
}
