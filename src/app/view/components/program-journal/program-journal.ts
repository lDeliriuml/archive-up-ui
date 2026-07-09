import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {Table} from '../../../shared/view/components/table/table/table';
import {TablePaginator} from '../../../shared/view/components/table/table-paginator/table-paginator';
import {
  CNC_PROGRAM_JOURNAL_VIEW_FIELD_LIST, CNC_PROGRAM_JOURNAL_VIEW_TEH_FIELD_LIST,
  CncProgramJournalViewStore
} from '../../../data/model/store/cnc-program-journal/cnc-program-journal-view-store';
import {ROLE_UNDEFINED, UserRoleAppEnum} from '../../../shared/auth/auth.config';
import {RoleStore} from '../../../shared/auth/model/store/role-store';
import {takeUntilDestroyed, toObservable} from '@angular/core/rxjs-interop';
import {EventsService} from '../../../data/service/events.service';
import {CncProgramJournalSearch} from '../../../data/model/search/cnc-program-journal-search';
import {debounceTime, distinctUntilChanged} from 'rxjs';
import {DELAY_TIME_SEARCH} from '../../../shared/shared-constant.config';
import {CncProgramJournalService} from '../../../data/service/store/cnc-program-journal.service';
import {LIST_IS_EMPTY, TABLE_PAGE_SIZE, TABLE_SIZE} from '../../../shared/view/components/table/table.config';
import {TableSelectedStore} from '../../../shared/view/components/table/model/store/table-selected-store';
import {FilterForJournal} from '../filter-for-journal/filter-for-journal';
import {TextT} from '../../../shared/translate/translate.config';

@Component({
  selector: 'app-program-journal',
  imports: [
    TranslatePipe,
    Table,
    TablePaginator,
    FilterForJournal
  ],
  templateUrl: './program-journal.html',
  styleUrl: './program-journal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgramJournal {
  private readonly unsubscribeAfterDestroy = inject(DestroyRef);
  private readonly eService = inject(EventsService);
  private readonly programJournalService = inject(CncProgramJournalService);

  readonly selectedProgramJournalView = input<CncProgramJournalViewStore | null>(null);
  readonly selectedProgramJournalViewChange = output<CncProgramJournalViewStore | null>();

  readonly currentRole = signal<RoleStore>(ROLE_UNDEFINED);

  readonly programJournalSearch = signal<CncProgramJournalSearch>(new CncProgramJournalSearch());
  readonly programJournalViewTextTable = signal<TextT | string>(new TextT(LIST_IS_EMPTY));
  readonly programJournalViewFieldList = signal<string[]>(CNC_PROGRAM_JOURNAL_VIEW_FIELD_LIST);
  readonly programJournalViewList = signal<CncProgramJournalViewStore[]>([]);
  readonly programJournalViewTotalFounded = signal<number>(0);
  programJournalPageSizeList = [TABLE_PAGE_SIZE.Value10, TABLE_PAGE_SIZE.Value20, TABLE_PAGE_SIZE.Value50];
  selectedProgramJournalViewIsView = false;

  constructor() {
    this._getCurrentRole();
    this._changeProgramJournalSearch();
    this.searchProgramJournal(this.programJournalSearch());
    effect(() => {
      const currentRole = this.currentRole();
      if (!currentRole) return;
      switch (this.currentRole().name) {
        case UserRoleAppEnum.OMIRUP:
        case UserRoleAppEnum.OPERATOR:
          this.programJournalViewFieldList.set(CNC_PROGRAM_JOURNAL_VIEW_TEH_FIELD_LIST);
          break;
        default:
          this.programJournalViewFieldList.set(CNC_PROGRAM_JOURNAL_VIEW_FIELD_LIST);
      }
    });
  }
  //подписка на получение текущей роли
  _getCurrentRole() {
    this.eService.getCurrentRole()
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(currentRole => {
        if (!currentRole)
          return;

        this.currentRole.set(currentRole);
      });
  }
  //подписка на изменение поискового объекта заданий из ЖУП
  _changeProgramJournalSearch() {
    toObservable(this.programJournalSearch)
      .pipe(
        debounceTime(DELAY_TIME_SEARCH),
        distinctUntilChanged(),
        takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(programJournalSearch => {
        this.searchProgramJournal(programJournalSearch);
      });
  }
  //поиск заданий в ПО Журнал УП
  searchProgramJournal(programJournalSearch: CncProgramJournalSearch) {
    this.programJournalViewTextTable.set(new TextT('SHARED.TABLE.IS-LOADING'));
    this.programJournalService.searchPageView(programJournalSearch)
      .pipe(takeUntilDestroyed(this.unsubscribeAfterDestroy))
      .subscribe(programJournalOnPage => {
        if (programJournalOnPage) {
          this.programJournalViewList.set(programJournalOnPage.content);
          this.programJournalViewTotalFounded.set(programJournalOnPage.totalElements);
          this.programJournalViewTextTable.set(new TextT('TABLE.PROGRAM-JOURNAL.LIST-IS-DOWNLOAD'));
        } else {
          this.resetTableProgramJournal('TABLE.PROGRAM-JOURNAL.LIST-IS-EMPTY');
        }
      });
  }
  //изменение поискового объекта для заданий из ЖУП
  changeProgramJournalSearch(part: Partial<CncProgramJournalSearch>) {
    const updateProgramJournalSearch = {...this.programJournalSearch(), ...part};
    this.programJournalSearch.set(updateProgramJournalSearch);
  }
  //сброс найденных заданий из ЖУП
  resetTableProgramJournal(keyForTextTable: string) {
    this.programJournalViewList.set([]);
    this.programJournalViewTotalFounded.set(0);
    this.programJournalViewTextTable.set(new TextT(keyForTextTable));
    this.selectedProgramJournalViewChange.emit(null);
  }
  //сброс всех фильтров и обновление таблицы заданий из ЖУП
  resetAndReloadProgramJournalTable() {
    this.programJournalSearch.set(new CncProgramJournalSearch());
  }
  //выбор задания из таблицы ЖУП
  selectProgramJournal(tableSelectedStore: TableSelectedStore<CncProgramJournalViewStore>) {
    const selectedProgramJournalView = {...tableSelectedStore.selectedObject};//делаем клон выбранного задания
    //если вызвали контекстное меню или двойной клик по комплекту, то
    if (tableSelectedStore.isContextMenu || tableSelectedStore.isShow) {
      this.selectedProgramJournalViewIsView = tableSelectedStore.isShow;//ставим флаг просмотра пришедшим из таблицы
      this.selectedProgramJournalViewChange.emit(selectedProgramJournalView)//заполняем выбранное задание
      return;//выходим из метода
    }
    //при обычном выборе (без контекстного и двойного клика)
    this.selectedProgramJournalViewIsView = false;//флаг просмотра ставим как false
    //если id выбранного задания не равен id задания, выбранного до него, то
    if (selectedProgramJournalView.id !== this.selectedProgramJournalView()?.id) {
      this.selectedProgramJournalViewChange.emit(selectedProgramJournalView);//делаем задание выбранным
    } else {//иначе
      this.selectedProgramJournalViewChange.emit(null);//убираем выбор с выбранного задания
    }
  }

  protected readonly TABLE_SIZE = TABLE_SIZE;
}
