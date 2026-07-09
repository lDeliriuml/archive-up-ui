import {IBase} from '../../../shared/model/dto/i-base';
import {Expose, Type} from 'class-transformer';
import {FileSavingRequestDTO} from './file-saving-request-dto';

export class CncProgramSetFileSavingRequestDTO implements IBase {
  @Expose()
  programSetId?: number;
  @Expose()
  programSetVersionId?: number;
  @Expose()
  programId?: number;
  @Expose()
  @Type(() => FileSavingRequestDTO)
  fileSavingRequest?: FileSavingRequestDTO;
}
