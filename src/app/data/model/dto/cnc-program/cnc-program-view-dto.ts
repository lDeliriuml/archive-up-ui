import {ABase} from '../../../../shared/model/dto/a-base';
import {Expose, Type} from 'class-transformer';
import {StatusEnum} from '../dto.config';

//управляющая программа (она входит в комплект)
export class CncProgramViewDTO extends ABase {
  @Expose()
  programSetId?: number;//id комплекта
  @Expose()
  programName?: string;//имя файла уп (единое для всех файлов, та просто меняется расширение)
  @Expose()
  fileName?: string;//имя файла уп (модернизируется расширение на backend)
  @Expose()
  fileId?: number;//id файла
  @Expose()
  certificateFileName?: string;//имя файла сертификата
  @Expose()
  certificateFileId?: number;//id файла сертификата
  @Expose()
  description?: string;//описание (комментарий)
  @Expose()
  @Type(() => Date)
  createdAt?: Date;//дата создания уп в бд архива уп
  @Expose()
  @Type(() => Date)
  modifiedAt?: Date;//дата модификации уп в бд архива уп

  //зависит от версии
  @Expose()
  versionId?: number;//id версии уп
  @Expose()
  versionNumber?: number;//номер версии уп
  @Expose()
  programSetVersionId?: number;//id версии комплекта
  @Expose()
  originalFileName?: string;//имя оригинального файла
  @Expose()
  originalCertificateFileName?: string;//имя оригинального файла сертификации
  @Expose()
  fileVersionId?: number;//id версии файла (для файлового сервиса)
  @Expose()
  certificateFileVersionId?: number;//id версии файла сертификата (для файлового сервиса)
  @Expose()
  @Type(() => Date)
  developmentDate?: Date;//дата разработки УП
  @Expose()
  @Type(() => Date)
  approvementDate?: Date;//дата утверждения УП
  @Expose()
  estimatedTime?: number;//расчетное время Т маш
}
