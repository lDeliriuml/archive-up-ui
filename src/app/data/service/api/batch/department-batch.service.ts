import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {DepartmentDTO} from '../../../model/dto/department/department-dto';

@Injectable({
  providedIn: 'root',
})
export class DepartmentBatchService extends ABatchService<DepartmentDTO> {
  constructor() {
    super(ControllerUrlEnum.DEPARTMENT);
  }
}
