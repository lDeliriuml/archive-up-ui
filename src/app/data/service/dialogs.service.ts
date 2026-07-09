import {inject, Injectable} from '@angular/core';
import {NgbModal, NgbModalConfig} from '@ng-bootstrap/ng-bootstrap';
import {
  DEFAULT_ANIMATION,
  DEFAULT_BACKDROP,
  DEFAULT_KEYBOARD,
  DEFAULT_SCROLLABLE, DEFAULT_SIZE, DialogModeEnum, DialogSizeEnum
} from '../../shared/open-dialog/dialog.config';
import {CncProgramSetStore} from '../model/store/cnc-program-set/cnc-program-set-store';
import {CncProgramSetViewStore} from '../model/store/cnc-program-set/cnc-program-set-view-store';
import {ProgramSetDialog} from '../../view/dialogs/program-set.dialog/program-set.dialog';
import {ProgramDialog} from '../../view/dialogs/program.dialog/program.dialog';
import {CncProgramViewStore} from '../model/store/cnc-program/cnc-program-view-store';
import {CncProgramStore} from '../model/store/cnc-program/cnc-program-store';

@Injectable({
  providedIn: 'root',
})
export class DialogsService {
  private readonly modal = inject(NgbModal);
  private readonly modalConfig = inject(NgbModalConfig);

  constructor() {
    this.modalConfig.backdrop = DEFAULT_BACKDROP;
    this.modalConfig.keyboard = DEFAULT_KEYBOARD;
    this.modalConfig.animation = DEFAULT_ANIMATION;
    this.modalConfig.scrollable = DEFAULT_SCROLLABLE;
    this.modalConfig.size = DEFAULT_SIZE;
  }

  //открытие окна действий с комплектом
  openProgramSetActionDialog(dialogMode: DialogModeEnum, pSet: CncProgramSetStore | null): any {
    const openPSAD = this.modal.open(ProgramSetDialog, {size: DialogSizeEnum.XL});
    openPSAD.componentInstance.dialogMode = dialogMode;
    openPSAD.componentInstance.programSet = pSet;
    return openPSAD.closed;
  }
  //открытие окна действий с УП
  openProgramActionDialog(dialogMode: DialogModeEnum, p: CncProgramStore | null): any {
    const openPAD = this.modal.open(ProgramDialog, {size: DialogSizeEnum.XL});
    openPAD.componentInstance.dialogMode = dialogMode;
    openPAD.componentInstance.program = p;
    return openPAD.closed;
  }

}
