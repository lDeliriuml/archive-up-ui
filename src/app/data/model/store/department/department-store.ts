import {DepartmentDTO} from '../../dto/department/department-dto';

export class DepartmentStore extends DepartmentDTO {
  override toString() {
    return this.name ?? '';
  }
}
