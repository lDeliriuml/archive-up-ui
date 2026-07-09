import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {ControllerUrlEnum} from '../../service.config';
import {NavOsnastkaDTO} from '../../../model/dto/nav-osnastka-dto';
import {NavOsnastkaSearch} from '../../../model/search/nav-osnastka-search';

@Injectable({
  providedIn: 'root',
})
export class NavOsnastkaSearchService extends ASearchService<NavOsnastkaDTO, NavOsnastkaSearch> {
  constructor() {
    super(ControllerUrlEnum.NAV_OSNASTKA);
  }
}
