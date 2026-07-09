import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';

export class CncProgramVersionViewDTO extends ABase {
  @Expose()
  versionNumber?: number;//номер версии
  @Expose()
  programId?: number;//id уп
  @Expose()
  programName?: string;//имя уп
  @Expose()
  programSetId?: number;//id комплекта уп
  @Expose()
  programSetVersionId?: number;//id версии комплекта
  @Expose()
  originalFileName?: string;//имя оригинального файла
  @Expose()
  originalCertificateFileName?: string;//имя оригинального файла сертификации
  @Expose()
  fileId?: number;//id файла уп
  @Expose()
  fileVersionId?: number;//id версии файла (для файлового сервиса)
  @Expose()
  certificateFileId?: number;//id файла сертификата
  @Expose()
  certificateFileVersionId?: number;//id версии файла сертификата (для файлового сервиса)
  @Expose()
  @Type(() => Date)
  developmentDate?: Date;//дата разработки
  @Expose()
  @Type(() => Date)
  approvementDate?: Date;//дата утверждения
  @Expose()
  estimatedTime?: number;//Т маш
  @Expose()
  description?: string;//описание (комментарий)
  @Expose()
  @Type(() => Date)
  createdAt?: Date;//дата создания версии в бад архива уп
  @Expose()
  @Type(() => Date)
  modifiedAt?: Date;//дата модификации версии в бд архива уп
}
