import {Expose} from 'class-transformer';
import {IBase} from '../../../shared/model/dto/i-base';

export class CertificateDetailedJournalMessageDTO implements IBase {
  @Expose()
  fileName?: string;
  @Expose()
  messageText?: string;
  @Expose()
  messageType?: string;
  @Expose()
  ncProgramText?: string;
  @Expose()
  stringNumber?: number;
}
