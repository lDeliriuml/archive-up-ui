import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {CncProgramVersionDTO} from '../../../model/dto/cnc-program-version/cnc-program-version-dto';
import {CncProgramVersionViewDTO} from '../../../model/dto/cnc-program-version/cnc-program-version-view-dto';
import {CncProgramVersionSearch} from '../../../model/search/cnc-program-version-search';

@Injectable({
  providedIn: 'root',
})
export class CncProgramVersionSearchService extends ASearchService<CncProgramVersionDTO | CncProgramVersionViewDTO, CncProgramVersionSearch> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_VERSION);
  }
}
