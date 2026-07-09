import { Injectable } from '@angular/core';
import {ACrudService} from '../../../../shared/service/crud/a-crud.service';
import {UserDTO} from '../../../model/dto/user/user-dto';
import {ControllerUrlEnum} from '../../service.config';
import {UserViewDTO} from '../../../model/dto/user/user-view-dto';

@Injectable({
  providedIn: 'root',
})
export class UserCrudService extends ACrudService<UserDTO | UserViewDTO> {
  constructor() {
    super(ControllerUrlEnum.USER);
  }
}
