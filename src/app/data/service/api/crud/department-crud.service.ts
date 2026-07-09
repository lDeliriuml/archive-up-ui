import { Injectable } from '@angular/core';
import {ControllerUrlEnum} from '../../service.config';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {DepartmentDTO} from '../../../model/dto/department/department-dto';
import {DepartmentViewDTO} from '../../../model/dto/department/department-view-dto';

@Injectable({
  providedIn: 'root',
})
export class DepartmentCrudService extends ACrudService<DepartmentDTO | DepartmentViewDTO> {
  constructor() {
    super(ControllerUrlEnum.DEPARTMENT);
  }
}
