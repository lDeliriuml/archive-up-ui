import {IBase} from '../../../shared/model/dto/i-base';
import {Expose} from 'class-transformer';

export class NavDseDTO implements IBase {
  @Expose()
  codDse?: number;
  @Expose()
  oboz?: string;
  @Expose()
  name?: string;
}
