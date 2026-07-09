import { HttpInterceptorFn } from '@angular/common/http';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  //todo тут необходимо будет прописать конвертацию любых error в наш класс CustomError или как-то так и затем пробросить его дальше
  // возможна обработка перехода на другие страницы, platform или access-denied
  return next(req);
};
