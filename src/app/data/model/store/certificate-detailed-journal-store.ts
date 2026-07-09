import {Expose, Type} from 'class-transformer';
import {CertificateDetailedJournalDTO} from '../dto/certificate-detailed-journal-dto';
import {CertificateDetailedJournalMessageStore} from './certificate-detailed-journal-message-store';

export class CertificateDetailedJournalStore extends CertificateDetailedJournalDTO {
  @Expose()
  @Type(() => CertificateDetailedJournalMessageStore)
  declare messages?: CertificateDetailedJournalMessageStore[];
}
