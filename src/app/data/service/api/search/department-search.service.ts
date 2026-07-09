import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {DepartmentDTO} from '../../../model/dto/department/department-dto';
import {DepartmentViewDTO} from '../../../model/dto/department/department-view-dto';
import {DepartmentSearch} from '../../../model/search/department-search';

@Injectable({
  providedIn: 'root',
})
export class DepartmentSearchService extends ASearchService<DepartmentDTO | DepartmentViewDTO, DepartmentSearch> {
  constructor() {
    super(ControllerUrlEnum.DEPARTMENT);
  }
}
