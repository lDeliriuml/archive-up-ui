import {Injectable} from '@angular/core';
import {ASearchService} from '../../../../shared/service/search/a-search.service';
import {UserDTO} from '../../../model/dto/user/user-dto';
import {UserSearch} from '../../../model/search/user-search';
import {ControllerUrlEnum} from '../../service.config';
import {UserViewDTO} from '../../../model/dto/user/user-view-dto';

@Injectable({
  providedIn: 'root',
})
export class UserSearchService extends ASearchService<UserDTO | UserViewDTO, UserSearch> {
  constructor() {
    super(ControllerUrlEnum.USER);
  }
}
