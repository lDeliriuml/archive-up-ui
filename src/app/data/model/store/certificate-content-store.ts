import {Expose, Type} from 'class-transformer';
import {CertificateContentDTO} from '../dto/certificate-content-dto';
import {CertificateDetailedJournalStore} from './certificate-detailed-journal-store';

export class CertificateContentStore extends CertificateContentDTO {
  @Expose()
  @Type(() => CertificateDetailedJournalStore)
  declare detailedJournal?: CertificateDetailedJournalStore;
}
