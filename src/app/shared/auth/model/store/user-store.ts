import {UserDTO} from '../dto/user-dto';
import {UserRoleAppEnum} from '../../auth.config';
import {RoleStore} from './role-store';

export class UserStore extends UserDTO {
  //преобразование строки только с первой заглавной буквой
  private capitalizeFirst(str: string | null | undefined, isShort = false) {
    if (!str) return '';
    return isShort ? str.charAt(0).toUpperCase() + '.' : str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
  //получаем полное ФИО в одной переменной
  private getFullName(isShort = false) {
    if (!this.firstName || !this.lastName) return 'invalid data for full name';
    return `${this.capitalizeFirst(this.lastName, false)} ${this.capitalizeFirst(this.firstName, isShort)} ${this.capitalizeFirst(this.patronymicName, isShort)}`;
  }
  get fullName() {
    return this.getFullName();
  }
  get fullNameShort() {
    return this.getFullName(true);
  }
  //получаем имя для локального хранилища
  get lsName() {
    if (!this.id || !this.firstName || !this.lastName) return 'invalid data for ls name';
    return this.id + this.lastName.toLowerCase() + this.firstName.toLowerCase();
  }
  //получаем список ролей для текущего приложения
  get roleSetForApp() {
    if (!this.roleSet || this.roleSet.length == 0) return [];
    return this.roleSet.filter((role) => Object.values(UserRoleAppEnum).includes(role.name))
      .sort((a, b) => {
        const ROLE_ORDER = Object.values(UserRoleAppEnum);
        return ROLE_ORDER.indexOf(a.name) - ROLE_ORDER.indexOf(b.name);
      });
  }

  constructor(id: number, firstName: string, lastName: string, patronymicName: string, roleSet: RoleStore[]) {
    super();
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.patronymicName = patronymicName;
    this.roleSet = roleSet;
  }
}
