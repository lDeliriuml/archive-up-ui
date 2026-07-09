import {Expose, Type} from 'class-transformer';
import {IBase} from '../../../shared/model/dto/i-base';
import {CertificateDetailedJournalDTO} from './certificate-detailed-journal-dto';

export class CertificateContentDTO implements IBase {
  @Expose()
  md5?: string;
  @Expose()
  rawJournal?: string;
  @Expose()
  @Type(() => CertificateDetailedJournalDTO)
  detailedJournal?: CertificateDetailedJournalDTO;
}
