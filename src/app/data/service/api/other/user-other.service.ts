import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ControllerUrlEnum} from '../../service.config';
import {Observable} from 'rxjs';
import {OtherUrlEnum} from './other.config';
import {UserDTO} from '../../../model/dto/user/user-dto';

@Injectable({
  providedIn: 'root',
})
export class UserOtherService {
  private readonly httpClient = inject(HttpClient);
  private readonly controllerUrl = ControllerUrlEnum.USER;

  load(id: number): Observable<UserDTO> {
    return this.httpClient.post<UserDTO>(`${this.controllerUrl}${OtherUrlEnum.LOAD}`, id);
  }
  loadAll(): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.controllerUrl}${OtherUrlEnum.LOAD_ALL}`, null);
  }
  getCurrentUser(): Observable<UserDTO> {
    return this.httpClient.post<UserDTO>(`${this.controllerUrl}${OtherUrlEnum.GET_CURRENT_USER}`, null);
  }
}
