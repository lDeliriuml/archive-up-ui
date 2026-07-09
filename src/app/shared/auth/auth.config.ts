import {UserStore} from './model/store/user-store';
import {RoleStore} from './model/store/role-store';
import {InjectionToken} from '@angular/core';
import {environment} from '../../../environments/environment';

// ==================== URL Конфигурация ====================
export const AUTH_CONTROLLER_URL = '/auth/'
export const AUTH_URL_TOKEN = new InjectionToken<string>('url auth', {
  providedIn: 'root',
  factory: () => environment.authURL + AUTH_CONTROLLER_URL
})
export const LOGIN_URL_TOKEN = new InjectionToken<string>('url login', {
  providedIn: 'root',
  factory: () => environment.loginUrl + '/'
})

// ==================== URL Enum с частью url адреса для авторизации и логина ====================
export enum AuthLoginUrlEnum {
  AUTO = 'auto',
  LOGOUT = 'logout',
  USER_MAIN = 'user-main'
}

//todo переместить список ролей из shared в по и возможно сделать получение списка ролей через сервис,
// дополнительно тут сделать набор полей для дефолта, типа разработчик и просмотр, а остальные добавлять из ролей в самом ПО

// ==================== Enum возможных ролей пользователя для приложения ====================
export enum UserRoleAppEnum {
  MAINTAINER = 'MAINTAINER', //разработчик - он просто бог
  ADMIN_OMIRUP = 'CNCPARCHIVE_ADMIN_OMIRUP', //регистрация и выдача прав пользователям, полный доступ к УП и справочникам, журналу событий
  ADMIN_TOCHPU = 'CNCPARCHIVE_ADMIN_TOCHPU', //
  OMIRUP = 'CNCPARCHIVE_OMIRUP', //запись, чтение, загрузка УП
  TOCHPU = 'CNCPARCHIVE_TOCHPU', //запись, чтение, загрузка УП
  PROVERIL = 'CNCPARCHIVE_PROVERIL', //простановка статусов УП
  OPERATOR = 'CNCPARCHIVE_OPERATOR', //просмотр и выгрузка УП
  VIEW = 'CNCPARCHIVE_VIEW', //просмотр УП
  NONE = 'NONE_ROLE'
}

// ==================== Специальные ID пользователя ====================
export enum SpecialUserId {
  UNDEFINED = 999999999,    // отсутствующий пользователь
  PRODUCTION = 888888888,   // тестовый production пользователь
  DEVELOPMENT = 777777777   // разработчик (все роли)
}
export const ID_UNDEFINED = SpecialUserId.UNDEFINED;//для отсутствующего пользователь
export const ID_PRODUCTION = SpecialUserId.PRODUCTION;//для пользователя при тестировании
export const ID_DEVELOPMENT = SpecialUserId.DEVELOPMENT;//для разработчика

// ==================== Предопределенные пользователи ====================
const ROLE_MAINTAINER = new RoleStore(1, UserRoleAppEnum.MAINTAINER, "Архив УП: Разработчик");
const ROLE_ADMIN_OMIRUP = new RoleStore(2, UserRoleAppEnum.ADMIN_OMIRUP, "Архив УП: Администратор ОМИРУП");
const ROLE_ADMIN_TOCHPU = new RoleStore(3, UserRoleAppEnum.ADMIN_TOCHPU, "Архив УП: Администратор ТОЧПУ");
const ROLE_OMIRUP = new RoleStore(4, UserRoleAppEnum.OMIRUP, "Архив УП: Технолог ОМИРУП");
const ROLE_TOCHPU = new RoleStore(5, UserRoleAppEnum.TOCHPU, "Архив УП: Технолог ТОЧПУ");
const ROLE_PROVERIL = new RoleStore(6, UserRoleAppEnum.PROVERIL, "Архив УП: Проверяющий УП");
const ROLE_OPERATOR = new RoleStore(7, UserRoleAppEnum.OPERATOR, "Архив УП: Оператор");
const ROLE_VIEW = new RoleStore(8, UserRoleAppEnum.VIEW, "Архив УП: Просмотр");

//инициализация отсутствующей роли
export const ROLE_UNDEFINED = new RoleStore(ID_UNDEFINED, UserRoleAppEnum.NONE, 'Роль у пользователя не найдена');
//инициализация отсутствующего пользователя
export const USER_UNDEFINED = new UserStore(ID_UNDEFINED, 'отсутствует', 'Пользователь', '', [ROLE_UNDEFINED]);

//инициализация пользователя-разработчика, если выключена авторизация (со всеми доступными ролями)
export const USER_DEVELOPMENT = new UserStore(ID_DEVELOPMENT, 'Приложения', 'Разработчик', '',
  [ROLE_MAINTAINER, ROLE_ADMIN_OMIRUP, ROLE_ADMIN_TOCHPU, ROLE_OMIRUP, ROLE_TOCHPU,
    ROLE_PROVERIL, ROLE_OPERATOR, ROLE_VIEW]);
//инициализация пользователя для тестирования, если выключена авторизация (для тестового production)
// export const USER_PRODUCTION = new UserStore(ID_PRODUCTION, 'Некий', 'Тестовый', 'Пользователь',
//   [ROLE_ADMIN_OMIRUP, ROLE_ADMIN_TOCHPU, ROLE_OMIRUP, ROLE_TOCHPU,
//     ROLE_PROVERIL, ROLE_OPERATOR, ROLE_VIEW]);
export const USER_PRODUCTION = new UserStore(ID_PRODUCTION, 'Некий', 'Тестовый', 'Пользователь',
  [ROLE_ADMIN_OMIRUP, ROLE_OMIRUP, ROLE_OPERATOR, ROLE_VIEW]);
