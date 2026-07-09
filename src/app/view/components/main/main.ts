import {ChangeDetectionStrategy, Component, DestroyRef, inject, signal} from '@angular/core';
import {Header} from '../../../shared/view/components/header/header/header';
import {Body} from '../body/body';
import {Footer} from '../../../shared/view/components/footer/footer/footer';
import {
  APP_NAME,
  CURRENT_APP_VERSION,
  DEFAULT_INSTRUCTION_FILE_PATH,
  DEFAULT_INSTRUCTION_TAB_NAME
} from '../../../app-constant.config';
import {LANGUAGE, Language, TextT} from '../../../shared/translate/translate.config';
import {InstructionStore} from '../../../shared/model/store/instruction-store';
import {EventsService} from '../../../data/service/events.service';
import {NewsStore} from '../../../shared/view/dialogs/news-dialog/model/store/news-store';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-main',
  imports: [
    Header,
    Body,
    Footer
  ],
  templateUrl: './main.html',
  styleUrl: './main.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Main {
  private readonly eService = inject(EventsService);
  private readonly unsubscribeAfterDestroy = inject(DestroyRef);
  protected readonly currentLanguage = signal<Language>(LANGUAGE.Ru);
  constructor() {
    this.eService.setCurrentAppVersion(CURRENT_APP_VERSION);
    this.eService.setAppName(new TextT(APP_NAME));
    this.eService.setInstruction(new InstructionStore(DEFAULT_INSTRUCTION_FILE_PATH, DEFAULT_INSTRUCTION_TAB_NAME));
    this._subCurrentLanguage();
    this.createNews();
  }
  //подписка на получение языка для перевода
  _subCurrentLanguage() {
    this.eService.getCurrentLanguage()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(currentLanguage => {
        if (currentLanguage)
          this.currentLanguage.set(currentLanguage);
      });
  }
  //установить дату новой версии
  setNewsDate(day: number, month: number, year: number) {
    return new Date(year, month-1, day);
  }
  private createNews() {
    let allNews: NewsStore[] = [];
    allNews.push(
      new NewsStore('v.0.12.10', this.setNewsDate(28, 5, 2026),
      ['В правом верхнем углу добавлена кнопка отображения/скрытия подсказок при наведении мышки на элемент.',
        'Добавлены некоторые подсказки при наведении мышки на элемент.',
        'Открыта роль "Администратор ОМИРУП".']));
    allNews.push(
      new NewsStore('v.0.11.9', this.setNewsDate(14, 4, 2026),
      ['В таблицах для всех ролей изменено количество элементов на странице на 10, 20, 50.',
        'Для роли "Технолог ОМИРУП" :',
        '- добавлена возможность скачивать комплекты и файлы УП,',
        '- добавлена возможность редактировать примечание комплектов и УП,',
        '- добавлен фильтр по основным столбцам в таблице заданий ЖУП,',
        '- изменен порядок отображения столбцов в таблице задний ЖУП.',
        'Небольшие корректировки отображаемых элементов.']));
    allNews.push(
      new NewsStore('v.0.10.8', this.setNewsDate(8, 4, 2026),
      ['Обновлен показ уведомлений при ошибках и успешных действиях.',
        'Добавлена роль "Технолог ОМИРУП".',
        'Добавлен базовый набор возможностей для роли "Технолог ОМИРУП".']));
    allNews.push(
      new NewsStore('v.0.9.8', this.setNewsDate(31, 3, 2026),
      ['В диалоговом окне "Информация о приложении" теперь можно по клику на почту отправлять письма (необходимо выбрать Outlook).',
        'В диалоговом окне "Информация о приложении" теперь можно по клику на телефон совершать вызов (необходимо выбрать Skype for business).',
        'Добавлено сохранение выставленного фильтра для поиска комплектов УП (выбрав один раз станок, потом не надо будет выбирать).',
        'Реализован просмотр карточки УП.',
        'Для роли "Оператор" теперь доступно редактирование примечания в карточках комплекта и УП.',
        'Оптимизация внутренних алгоритмов.']));
    allNews.push(new NewsStore('v.0.8.7', this.setNewsDate(25, 3, 2026),
      ['Добавлено контекстное меню для таблиц: комплекты УП и УП.',
        'Добавлено собственное отображение таблиц для ролей оператор, пользователь ОМИРУП и пользователь ТОЧПУ',
        'Реализована схема ограничения выбора станков с ролью "Оператор"',
        'Вынесены для постоянного отображения ряд фильтров для таблицы комплектов УП.',
        'В фильтре совмещены поля обозначение ДСЕ и оснастки в один общий.',
        'Добавлен поиск по имени файла при фильтрации таблицы комплектов УП.',
        'Добавлен поиск по отделу при фильтрации таблицы комплектов УП.',
        'Добавлено скачивание конкретного файла УП и файла сертификата при выборе УП в таблице УП.',
        'Добавлено отображение информации над таблице УП в виде: № комплекта, № версии комплекта, ДСЕ/оснастка.',
        'Небольшие корректировки в работе ПО.']));
    allNews.push(new NewsStore('v.0.7.6', this.setNewsDate(20, 3, 2026),
      ['Восстановление размера шрифта в таблицах вкладки "Архив УП" при следующем открытии ПО.',
        'По строкам в таблицах можно перемещаться клавишами стрелок и выбирать нужное через Enter.',
        'Добавлен просмотр содержимого файлов УП и сертификата (зависит от роли).',
        'Исправление некритических ошибок.']));
    allNews.push(
      new NewsStore('v.0.7.5', this.setNewsDate(13, 3, 2026),
      ['Исправлено отображение дат на корректное ("дд-мм-гггг").',
        'Добавлен выбор дат через календарь.',
        'Добавлена проверка выбранных файлов на четность кол-ва фалов, на одинаковое кол-во файлов УП и сертификатов' +
        ', попарное совпадение имен файла УП и сертификата.',
        'Оператор теперь скачивает архив только с файлами УП, администраторы - архив с файлами УП + сертификаты.',
        'Добавлены кнопки для полей ввода для проставления стандартного значения (н/т - Не требуется).',
        'Мелкие доработки: значок фильтра, исправление текста, надпись с общим кол-вом УП.']));
    allNews.push(
      new NewsStore('v.0.6.4', this.setNewsDate(11, 3, 2026),
      ['Добавлено предварительное разграничение по правам доступа.',
        'Исправление неточностей в работе ПО.']));
    allNews.push(
      new NewsStore('v.0.6.3', this.setNewsDate(5, 3, 2026),
      ['Добавлена возможность скачивания архива с файлами УП и сертификатов выбранного комплекта.',
        'Мелкие обновления и доработки по стабильной работе ПО.']));
    allNews.push(
      new NewsStore('v.0.5.2', this.setNewsDate(4, 3, 2026),
      ['В окне действий с комплектом добавлено формировании таблицы входящих в комплект УП, ' +
      'если комплект не создается.', 'При создании/копировании комплекта отображается таблица с заданиями из ЖУП.',
        'Появилась возможность просматривать/создавать/копировать/удалять комплект.', 'Небольшие переработки в логике и функциональности ПО.',
        'Добавлено окно подтверждения для действий на сайте (удаление чего-либо, смена пользователя и т.д.).']));
    allNews.push(
      new NewsStore('v.0.4.2', this.setNewsDate(2, 3, 2026),
      ['Добавлена таблица заданий из ЖУП в окне создания комплекта.',
        'Добавлено весеннее оформление.']));
    allNews.push(
      new NewsStore('v.0.3.2', this.setNewsDate(26, 2, 2026),
      ['Добавлено диалоговое окно "О приложении".  (© Филимонова Алёна.)',
        'Добавлено диалоговое окно создания комплекта УП.']));
    allNews.push(
      new NewsStore('v.0.2.2', this.setNewsDate(13, 2, 2026),
      ['Скорректирована логика работы фильтрации комплектов УП.',
        'Добавлена кнопка сброса всего фильтра комплектов УП.']));
    allNews.push(
      new NewsStore('v.0.2.1', this.setNewsDate(12, 2, 2026),
        ['Добавлена фильтрация комплектов УП.', 'Мелкие исправления.']));
    allNews.push(
      new NewsStore('v.0.1.1', this.setNewsDate(6, 2, 2026),
        ['Добавлена страница "Доступ-запрещен".  (© Филимонова Алёна.)']));
    allNews.push(
      new NewsStore('v.0.0.1', this.setNewsDate(20, 12, 2025),
        ['Начало разработки клиентской части приложения.']));
    this.eService.setNews(allNews);
  }
}
