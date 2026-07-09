import {ChangeDetectionStrategy, Component, computed, DestroyRef, inject, input, output, signal} from '@angular/core';
import {TABLE_PAGE_SIZE, TablePageSize} from '../table.config';
import {ABaseSearch} from '../../../../model/search/a-base-search';
import {Subject} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {FormsModule} from '@angular/forms';
import {
  NgbPagination,
  NgbPaginationFirst,
  NgbPaginationLast,
  NgbPaginationNext,
  NgbPaginationNumber,
  NgbPaginationPrevious, NgbTooltip
} from '@ng-bootstrap/ng-bootstrap';
import {TranslatePipe} from '@ngx-translate/core';
import {
  DELAY_TIME_CLOSE_FOR_TOOLTIP,
  DELAY_TIME_OPEN_FOR_TOOLTIP,
  SharedChecker
} from '../../../../shared-constant.config';
import {SharedEventsService} from '../../../../service/shared-events.service';

//создаем тип из объекта ABaseSearch только с полями, указанными после запятой
type PageFields = Pick<ABaseSearch, 'pageNumber' | 'pageSize'>;

@Component({
  selector: 'avi-table-paginator',
  imports: [
    FormsModule,
    NgbPagination,
    NgbPaginationFirst,
    NgbPaginationLast,
    NgbPaginationPrevious,
    NgbPaginationNext,
    NgbPaginationNumber,
    TranslatePipe,
    NgbTooltip
  ],
  templateUrl: './table-paginator.html',
  styleUrl: './table-paginator.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TablePaginator<S extends ABaseSearch> {
  protected readonly openTooltipDelay = DELAY_TIME_OPEN_FOR_TOOLTIP;
  protected readonly closeTooltipDelay = DELAY_TIME_CLOSE_FOR_TOOLTIP;
  protected readonly PAGE_OFFSET = 1;

  private readonly destroyRef = inject(DestroyRef);
  private readonly seService = inject(SharedEventsService);

  //обязательный параметр, содержащий поисковый объект
  readonly searchObject = input.required<S | null>();
  //обязательный параметр, содержащий общее количество найденных элементов
  readonly totalFoundedObjects = input.required<number | null>();
  //параметр, содержащий массив значений количества элементов на странице
  readonly pageSizeList = input<TablePageSize[]>([]);

  //поисковый объект, который отправляется родителю при его изменении
  readonly searchObjectChange = output<PageFields>()

  protected readonly uniqId = signal<string>(crypto.randomUUID());
  protected readonly currentPageSizeList = computed(() => {
    const pageSizeList = this.pageSizeList();
    return SharedChecker.isEmpty(pageSizeList) ? Object.values(TABLE_PAGE_SIZE) : Object.values(pageSizeList);
  });
  protected readonly currentPageSize = computed(() => this.searchObject()?.pageSize ?? 0);
  protected readonly currentPageNumber = computed(() => this.searchObject()?.pageNumber ?? 0);
  //диапазон отображаемых элементов на текущей странице
  protected readonly currentElements = computed(() => {
    const searchObject = this.searchObject();
    const totalFoundedObjects = this.totalFoundedObjects();
    if (SharedChecker.isNorU(searchObject) || SharedChecker.isNorU(totalFoundedObjects) || totalFoundedObjects === 0) return '0-0';
    const start = searchObject.pageNumber * searchObject.pageSize + 1;
    const end = Math.min((searchObject.pageNumber + 1) * searchObject.pageSize, totalFoundedObjects);
    return `${start}-${end}`;
  });
  protected readonly tooltipIsHide = signal(false);

  private readonly pageSubject: Subject<PageFields> = new Subject<PageFields>();

  constructor() {
    this.initSubscriptions();
  }
  //инициализация подписок
  private initSubscriptions() {
    this.subTooltipState();
    this.pageSubject
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(page => {
        this.searchObjectChange.emit({...page});
      });
  }
  //подписка на получение статуса отображения tooltip
  private subTooltipState() {
    this.seService.getTooltipState()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(state => {
        if (SharedChecker.isNull(state)) return;

        this.tooltipIsHide.set(!state);
      });
  }
  //нажали на кнопку сменить страницу
  onClickPageChanged(newPageNumber: number): void {
    const searchObjectTmp = this.searchObject();
    if (SharedChecker.isNorU(searchObjectTmp)) return;//нет поискового объекта
    const currentPageNumber = newPageNumber - this.PAGE_OFFSET;//текущая страница и есть выбранная
    if (searchObjectTmp.pageNumber === currentPageNumber) return;

    this.updatePage(currentPageNumber, searchObjectTmp.pageSize);
  }
  //выбрали другое кол-во элементов на странице
  onClickPageSizeChanged(newPageSize: number): void {
    const searchObjectTmp = this.searchObject();
    if (SharedChecker.isNorU(searchObjectTmp)) return;//нет поискового объекта
    if (searchObjectTmp.pageSize === newPageSize) return;//кол-во элементов не изменилось

    this.updatePage(0, newPageSize);
  }
  private updatePage(pageNumber: number, pageSize: number) {
    const page: PageFields = {pageNumber, pageSize};
    this.pageSubject.next(page);
  }
}
