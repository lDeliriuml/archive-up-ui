import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {MachineCrudService} from './crud/machine-crud.service';
import {MachineBatchService} from './batch/machine-batch.service';
import {MachineSearchService} from './search/machine-search.service';
import {MachineOtherService} from './other/machine-other.service';
import {MachineDTO} from '../../model/dto/machine/machine-dto';

@Injectable({
  providedIn: 'root',
})
export class MachineApiService {
  private readonly crudService = inject(MachineCrudService);
  private readonly batchService = inject(MachineBatchService);
  private readonly searchService = inject(MachineSearchService);
  private readonly otherService = inject(MachineOtherService);

  findAll(): Observable<MachineDTO[]> {
    return this.batchService.findAll();
  }
}
