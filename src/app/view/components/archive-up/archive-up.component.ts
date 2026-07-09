import {ChangeDetectionStrategy, Component} from '@angular/core';
import {ProgramSet} from '../program-set/program-set';
import {Program} from '../program/program';

@Component({
  selector: 'app-archive-up',
  imports: [
    ProgramSet,
    Program
  ],
  templateUrl: './archive-up.component.html',
  styleUrl: './archive-up.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArchiveUp {

}
