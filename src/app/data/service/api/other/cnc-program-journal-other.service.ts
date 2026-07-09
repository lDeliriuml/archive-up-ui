import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ControllerUrlEnum} from '../../service.config';
import {Observable} from 'rxjs';
import {OtherUrlEnum} from './other.config';

@Injectable({
  providedIn: 'root',
})
export class CncProgramJournalOtherService {
  private readonly httpClient = inject(HttpClient);
  private readonly controllerUrl = ControllerUrlEnum.PROGRAM_JOURNAL;




  findByProgramSet(programSet: any): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.FIND_BY_PROGRAM_SET}`, programSet);
  }
}
