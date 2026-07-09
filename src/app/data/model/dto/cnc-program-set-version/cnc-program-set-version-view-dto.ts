import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';
import {CncProgramVersionViewDTO} from '../cnc-program-version/cnc-program-version-view-dto';
import {StatusEnum} from '../dto.config';

export class CncProgramSetVersionViewDTO extends ABase {
  @Expose()
  versionNumber?: number;//номер версии
  @Expose()
  programSetId?: number;//id комплекта
  @Expose()
  status?: StatusEnum;//статус
  @Expose()
  razrabId?: number;//id разработчика
  @Expose()
  razrabName?: string;//разработчик
  @Expose()
  @Type(() => CncProgramVersionViewDTO)
  programVersions?: CncProgramVersionViewDTO[];//массив версий уп
  @Expose()
  isLast?: boolean;
  @Expose()
  description?: string;//описание
  @Expose()
  @Type(() => Date)
  createdAt?: Date;//дата создания версии комплекта в бд архива уп
  @Expose()
  @Type(() => Date)
  modifiedAt?: Date;//дата изменения версии комплекта в бд архива уп
}
