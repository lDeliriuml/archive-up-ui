import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ControllerUrlEnum} from '../../service.config';
import {Observable} from 'rxjs';
import {OtherUrlEnum} from './other.config';

@Injectable({
  providedIn: 'root',
})
export class DepartmentOtherService {
  private readonly httpClient = inject(HttpClient);
  private readonly controllerUrl = ControllerUrlEnum.DEPARTMENT;




  load(): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.LOAD}`, null);
  }
  loadAll(): Observable<any> {
    return this.httpClient.post<any>(`${this.controllerUrl}${OtherUrlEnum.LOAD_ALL}`, null);
  }
}
