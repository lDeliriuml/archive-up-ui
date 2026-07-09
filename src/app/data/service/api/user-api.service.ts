import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {UserCrudService} from './crud/user-crud.service';
import {UserBatchService} from './batch/user-batch.service';
import {UserSearchService} from './search/user-search.service';
import {UserOtherService} from './other/user-other.service';
import {UserDTO} from '../../model/dto/user/user-dto';
import {CncProgramJournalSearch} from '../../model/search/cnc-program-journal-search';
import {UserSearch} from '../../model/search/user-search';
import {UserViewDTO} from '../../model/dto/user/user-view-dto';

@Injectable({
  providedIn: 'root',
})
export class UserApiService {
  private readonly crudService = inject(UserCrudService);
  private readonly batchService = inject(UserBatchService);
  private readonly searchService = inject(UserSearchService);
  private readonly otherService = inject(UserOtherService);
  //получить всех пользователей
  findAll(): Observable<UserDTO[]> {
    return this.batchService.findAll();
  }
  //получить данные о текущем пользователе (пользователь идентифицируется из токена и приходят данные о нем из Архива УП)
  getCurrentUser(): Observable<UserDTO> {
    return this.otherService.getCurrentUser();
  }
  //поиск пользователей
  searchView(s: UserSearch): Observable<UserViewDTO[]> {
    return  this.searchService.searchView(s);
  }
}
