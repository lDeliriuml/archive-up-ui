import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {CncProgramDTO} from '../../../model/dto/cnc-program/cnc-program-dto';
import {CncProgramSearch} from '../../../model/search/cnc-program-search';
import {CncProgramViewDTO} from '../../../model/dto/cnc-program/cnc-program-view-dto';
import {ControllerUrlEnum} from '../../service.config';

@Injectable({
  providedIn: 'root',
})
export class CncProgramSearchService extends ASearchService<CncProgramDTO | CncProgramViewDTO, CncProgramSearch> {
  constructor() {
    super(ControllerUrlEnum.PROGRAM);
  }
}
