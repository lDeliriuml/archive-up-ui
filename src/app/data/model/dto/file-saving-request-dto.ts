import {Expose} from 'class-transformer';

export class FileSavingRequestDTO {
  @Expose()
  fileName?: string;
  @Expose()
  contentType?: string;
  @Expose()
  content?: string;
  @Expose()
  additionalInfo?: string;
  @Expose()
  saveIfExists?: boolean;
}
