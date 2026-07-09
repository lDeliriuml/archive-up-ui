import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {CncProgramSetVersionDTO} from '../../../model/dto/cnc-program-set-version/cnc-program-set-version-dto';
import {CncProgramSetVersionViewDTO} from '../../../model/dto/cnc-program-set-version/cnc-program-set-version-view-dto';
import {CncProgramSetVersionSearch} from '../../../model/search/cnc-program-set-version-search';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSetVersionSearchService extends ASearchService<CncProgramSetVersionDTO | CncProgramSetVersionViewDTO, CncProgramSetVersionSearch> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM_SET_VERSION);
  }
}
