import {ChangeDetectionStrategy, Component, computed, effect, inject, signal} from '@angular/core';
import {GARLAND_WIDTH} from '../garland.config';
import {ScreenService} from '../../../../service/screen/screen.service';
import {ScreenStore} from '../../../../service/screen/model/screen-store';

@Component({
  selector: 'avi-garland',
  imports: [],
  templateUrl: './garland.html',
  styleUrl: './garland.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Garland {
  private readonly sService = inject(ScreenService);

  private readonly windowsSize = signal<ScreenStore | null>(null);
  protected readonly garlandList = computed(() => {
    const windowsSize = this.windowsSize();
    if (!windowsSize) {
      return [];
    }
    const garlandCount = Math.round(windowsSize.width / GARLAND_WIDTH) + 1;
    return [...Array(garlandCount).keys()];
  });

  constructor() {
    this._subCurrentWindowsSize();
  }
  //подписка на размер окна браузера
  _subCurrentWindowsSize() {
    this.sService.getCurrentWindowsSize()
      .subscribe(windowsSize => {
        this.windowsSize.set(windowsSize);
      });
  }
}
