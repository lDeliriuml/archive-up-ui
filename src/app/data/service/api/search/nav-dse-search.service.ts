import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {NavDseDTO} from '../../../model/dto/nav-dse-dto';
import {NavDseSearch} from '../../../model/search/nav-dse-search';

@Injectable({
  providedIn: 'root',
})
export class NavDseSearchService extends ASearchService<NavDseDTO, NavDseSearch> {
  constructor() {
    super(ControllerUrlEnum.NAV_DSE);
  }
}
