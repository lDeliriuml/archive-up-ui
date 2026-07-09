import {inject, Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {DepartmentCrudService} from '../crud/department-crud.service';
import {DepartmentBatchService} from '../batch/department-batch.service';
import {DepartmentSearchService} from './department-search.service';
import {DepartmentOtherService} from '../other/department-other.service';
import {DepartmentDTO} from '../../../model/dto/department/department-dto';

@Injectable({
  providedIn: 'root',
})
export class DepartmentApiService {
  private readonly crudService = inject(DepartmentCrudService);
  private readonly batchService = inject(DepartmentBatchService);
  private readonly searchService = inject(DepartmentSearchService);
  private readonly otherService = inject(DepartmentOtherService);

  findAll(): Observable<DepartmentDTO[]> {
    return this.batchService.findAll();
  }
}
