import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';
import {CncProgramVersionDTO} from '../cnc-program-version/cnc-program-version-dto';
import {StatusEnum} from '../dto.config';
import {UserDTO} from '../user/user-dto';

export class CncProgramSetVersionDTO extends ABase {
  @Expose()
  versionNumber?: number;//номер версии
  @Expose()
  programSetId?: number;//id комплекта
  @Expose()
  status?: StatusEnum;//статус
  @Expose()
  journalEntryId?: number;//id записи комплекта в журнале уп
  @Expose()
  @Type(() => UserDTO)
  razrab?: UserDTO;
  @Expose()
  @Type(() => CncProgramVersionDTO)
  programVersions?: CncProgramVersionDTO[];//массив версий уп
  @Expose()
  description?: string;//описание
  @Expose()
  @Type(() => Date)
  createdAt?: Date;//дата создания версии комплекта в бд архива уп
  @Expose()
  @Type(() => Date)
  modifiedAt?: Date;//дата изменения версии комплекта в бд архива уп
}
