import {Expose, Type} from 'class-transformer';
import {IBase} from '../../../shared/model/dto/i-base';
import {CertificateDetailedJournalMessageDTO} from './certificate-detailed-journal-message-dto';

export class CertificateDetailedJournalDTO implements IBase {
  @Expose()
  assemblyTime?: string;
  @Expose()
  hostId?: string;
  @Expose()
  launchTime?: string;
  @Expose()
  libraryTime?: string;
  @Expose()
  developmentDate?:string;
  @Expose()
  EstimatedTime?: string;
  @Expose()
  loginName?: string;
  @Expose()
  serverId?: string;
  @Expose()
  userId?: string;
  @Expose()
  userName?: string;
  @Expose()
  @Type(() => CertificateDetailedJournalMessageDTO)
  messages?: CertificateDetailedJournalMessageDTO[];
}
