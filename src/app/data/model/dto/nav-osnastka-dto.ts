import {IBase} from '../../../shared/model/dto/i-base';
import {Expose} from 'class-transformer';

export class NavOsnastkaDTO implements IBase {
  @Expose()
  codOsn?: number;
  @Expose()
  oboz?: string;
  @Expose()
  name?: string;
}
