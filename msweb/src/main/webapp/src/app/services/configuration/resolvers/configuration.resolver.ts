import { ResolveFn } from '@angular/router';

export const configurationResolver: ResolveFn<boolean> = (route, state) => {
  return true;
};
