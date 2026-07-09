import { Routes } from '@angular/router';
import {Main} from './view/components/main/main';
import {AccessDenied} from './shared/auth/access-denied/access-denied';
import {authAndRoleGuard} from './shared/auth/auth.guard';
import {UserRoleAppEnum} from './shared/auth/auth.config';

export const routes: Routes = [
  { path: '', component: Main, canActivate: [authAndRoleGuard],
    data: {
      allowedRoleList: [
        UserRoleAppEnum.MAINTAINER,
        UserRoleAppEnum.ADMIN_OMIRUP,
        UserRoleAppEnum.ADMIN_TOCHPU,
        UserRoleAppEnum.OMIRUP,
        UserRoleAppEnum.TOCHPU,
        UserRoleAppEnum.PROVERIL,
        UserRoleAppEnum.OPERATOR,
        UserRoleAppEnum.VIEW
      ]
    }},
  { path: 'access-denied', pathMatch: 'full', component: AccessDenied },
  { path: '**', redirectTo: '' }
];
