import {
  ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {
  MissingTranslationHandler,
  provideTranslateService,
  TranslateLoader
} from '@ngx-translate/core';
import {environment} from '../environments/environment';
import {HttpBackend, provideHttpClient, withInterceptors} from '@angular/common/http';
import {DEFAULT_LANGUAGE, httpLoaderFactory, ReMissingTranslationHandler} from './shared/translate/translate.config';
import {authInterceptor} from './shared/auth/auth.interceptor';
import {spinnerInterceptor} from './shared/view/components/spinner/spinner.interceptor';
import {baseUrlInterceptor} from './shared/base-url.interceptor';
import {NgbDateAdapter, NgbDateParserFormatter, NgbDatepickerI18n} from '@ng-bootstrap/ng-bootstrap';
import {NgbCustomDatepickerI18n} from './shared/date/NgbCustomDatepickerI18n';
import {NgbCustomDateAdapter} from './shared/date/NgbCustomDateAdapter';
import {NgbCustomDateParserFormatter} from './shared/date/NgbCustomDateParserFormatter';
import {errorInterceptor} from './shared/error-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([baseUrlInterceptor, authInterceptor, errorInterceptor, spinnerInterceptor])
    ),
    provideTranslateService({
      lang:  DEFAULT_LANGUAGE,
      fallbackLang: environment.production ? DEFAULT_LANGUAGE : undefined,
      extend: true,
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps:[HttpBackend]
      },
      missingTranslationHandler: {
        provide: MissingTranslationHandler,
        useClass: ReMissingTranslationHandler
      }
    }),
    {provide: NgbDatepickerI18n, useClass: NgbCustomDatepickerI18n},
    {provide: NgbDateAdapter, useClass: NgbCustomDateAdapter},
    {provide: NgbDateParserFormatter, useClass: NgbCustomDateParserFormatter}
  ]
};
