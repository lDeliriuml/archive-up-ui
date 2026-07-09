import { Injectable } from '@angular/core';
import {ABatchService} from '../../../../shared/service/batch/a-batch.service';
import {UserDTO} from '../../../model/dto/user/user-dto';
import {ControllerUrlEnum} from '../../service.config';

@Injectable({
  providedIn: 'root',
})
export class UserBatchService extends ABatchService<UserDTO>{
  constructor() {
    super(ControllerUrlEnum.USER);
  }
}
