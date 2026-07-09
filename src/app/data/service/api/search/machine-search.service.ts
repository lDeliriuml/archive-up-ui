import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {MachineDTO} from '../../../model/dto/machine/machine-dto';
import {MachineViewDTO} from '../../../model/dto/machine/machine-view-dto';
import {MachineSearch} from '../../../model/search/machine-search';

@Injectable({
  providedIn: 'root',
})
export class MachineSearchService extends ASearchService<MachineDTO | MachineViewDTO, MachineSearch> {
  constructor() {
    super(ControllerUrlEnum.MACHINE);
  }
}
