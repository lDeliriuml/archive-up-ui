import { Injectable } from '@angular/core';
import {BehaviorSubject, debounceTime, distinctUntilChanged, fromEvent} from 'rxjs';
import {DELAY_TIME_CHECK_RESIZE_WINDOWS} from '../../shared-constant.config';
import {ScreenStore} from './model/screen-store';

@Injectable({
  providedIn: 'root'
})
export class ScreenService {
  constructor() {
    this.subWindowsSize();
  }
  //подписка на изменение размера окна браузера
  subWindowsSize() {
    fromEvent(window, 'resize')
      .pipe(
        debounceTime(DELAY_TIME_CHECK_RESIZE_WINDOWS),
        distinctUntilChanged())
      .subscribe(() => {
        this.setCurrentWindowsSize(window.innerWidth, window.innerHeight);
      });
  }

  //текущий размер окна браузера
  private currentWindowsSize$ = new BehaviorSubject(new ScreenStore(window.innerWidth, window.innerHeight));
  setCurrentWindowsSize(width: number, height: number) {
    this.currentWindowsSize$.next(new ScreenStore(width, height));
  }
  getCurrentWindowsSize() {
    return this.currentWindowsSize$.asObservable().pipe(distinctUntilChanged());
  }
}
