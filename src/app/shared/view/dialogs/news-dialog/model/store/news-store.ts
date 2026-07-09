export class NewsStore {
  constructor(version: string, date: Date, descriptionList: string[]) {
    this.version = version;
    this.date = date;
    this.descriptionList = descriptionList;
  }

  version: string;
  date: Date;
  descriptionList: string[];
}
