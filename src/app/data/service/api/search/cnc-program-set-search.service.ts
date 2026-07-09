import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {CncProgramSetDTO} from '../../../model/dto/cnc-program-set/cnc-program-set-dto';
import {CncProgramSetViewDTO} from '../../../model/dto/cnc-program-set/cnc-program-set-view-dto';
import {CncProgramSetSearch} from '../../../model/search/cnc-program-set-search';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetSearchService extends ASearchService<CncProgramSetDTO | CncProgramSetViewDTO, CncProgramSetSearch> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_SET);
  }
}
