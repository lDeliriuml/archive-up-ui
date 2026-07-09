import {ABase} from '../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';

export class FileVersionDTO extends ABase {
  @Expose()
  fileId?: number;
  @Expose()
  fileName?: string;
  @Expose()
  additionalInfo?: string;
  @Expose()
  @Type(() => Date)
  createAt?: Date;
  @Expose()
  @Type(() => Date)
  modifiedAt?: Date;
}
