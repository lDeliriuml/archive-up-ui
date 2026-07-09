import {ChangeDetectionStrategy, Component, DestroyRef, inject, signal} from '@angular/core';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {SharedEventsService} from '../../../../service/shared-events.service';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {LANGUAGE, Language} from '../../../../translate/translate.config';
import {TranslatePipe} from '@ngx-translate/core';
import {NewsStore} from '../model/store/news-store';

@Component({
  selector: 'app-news-dialog',
  imports: [
    TranslatePipe
  ],
  templateUrl: './news-dialog.html',
  styleUrl: './news-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsDialog {
  private readonly activeModal = inject(NgbActiveModal);
  private readonly seService = inject(SharedEventsService);
  private readonly unsubscribeAfterDestroy = inject(DestroyRef);

  protected readonly currentAppVersion = signal<string | null>(null);
  protected readonly userAppVersion = signal<string | null>(null);
  protected readonly currentLanguage = signal<Language>(LANGUAGE.Ru);
  protected readonly allNews = signal<NewsStore[]>([]);

  constructor() {
    this._subCurrentAppVersion();
    this._subUserAppVersion();
    this._subCurrentLanguage();
    this._subNews();
  }
  //подписка на получение текущей версии приложения
  _subCurrentAppVersion() {
    this.seService.getCurrentAppVersion()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(currentAppVersion => {
        this.currentAppVersion.set(currentAppVersion);
      })
  }
  //подписка на получение версии приложения для пользователя
  _subUserAppVersion() {
    this.seService.getUserAppVersion()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(userAppVersion => {
        this.userAppVersion.set(userAppVersion);
      })
  }
  //подписка на получение языка для перевода
  _subCurrentLanguage() {
    this.seService.getCurrentLanguage()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(currentLanguage => {
        if (currentLanguage)
          this.currentLanguage.set(currentLanguage);
      });
  }
  //подписка на получение новостей
  _subNews() {
    this.seService.getNews()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(news => {
        this.allNews.set(news);
      });
  }
  //показать даты в нужном виде
  showNewsDate(date: Date) {
    return date.toLocaleDateString(this.currentLanguage(), {day:'2-digit' ,month:'long', year:'numeric'});
  }
  //нажали закрыть окно
  onClose() {
    this.activeModal.close();
  }
}
