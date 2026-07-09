import {UserViewDTO} from '../../dto/user/user-view-dto';
import {Expose, Transform} from 'class-transformer';

export class UserViewStore extends UserViewDTO {
  @Expose({toClassOnly: true})
  @Transform(({obj}) => `${obj.name1} ${obj.name2 ?? ''} ${obj.name3 ?? ''}`)
  fullName?: string;
  @Expose({toClassOnly: true})
  @Transform(({obj}) => `${obj.name1} ${obj?.name2?.at(0).toUpperCase() ?? ''}.${obj?.name3?.at(0).toUpperCase() ?? ''}.`)
  fullShortName?: string;

  override toString() {
    return this.fullShortName ?? '';
  }
}
