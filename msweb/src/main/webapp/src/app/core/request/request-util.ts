import { HttpParams } from '@angular/common/http';

import { ActivatedRoute, Router } from '@angular/router';

export const createRequestOption = (req?: any): HttpParams => {
  let options: HttpParams = new HttpParams();

  if (req) {

    if (req.sort) {
      req.sort.forEach((val: string) => {
        options = options.append('sort', val);
      });
    }
    Object.entries(req).forEach(([key, val]) => {
     
      if(key!=='sort'){
        if (val !== undefined && val !== null) {
          for (const value of [].concat(req[key]).filter(v => v !== '')) {
            options = options.append(key, value);
          }
        }
      }
      
    });
  }

  return options;
};

export const queryParams = (
  router: Router,
  activedRoute: ActivatedRoute,
  req?: any,
  type = true
):any => {
  if (type) {
    if (req) {
      router.navigate(['.'], {
        relativeTo: activedRoute,
        queryParams: req,
      });
    }
  } else {
    router.navigate(['.'], {
      relativeTo: activedRoute,
      queryParams: req
    });
  }
};

export const getParams = (data: any, req: any): any => {
  for (const [key, value] of Object.entries(data)) {
    if (!String(value)) {
      delete req[key];
    } else {
      req[key] = value;
    }
  }
  console.log("GLOBAL REQUEST: " + req)
  return req;
};


export const compareFn = (c1:any, c2:any): boolean => {
  return c1 && c2 && (c1.id === c2.id || c2 === c1.id);
};

export const compareFnArray = (c1:any, c2:any): boolean => {
  return c1 && c2 ? c1.id === c2.id : c1 === c2;
};

export const queryParamsChild = (
  router: Router,
  activedRoute: ActivatedRoute,
  req?: any,
  type = true
):any => {

  const urlTree = router
  .createUrlTree([], {
    relativeTo: activedRoute,
    queryParams: req
  });

  const url = router.serializeUrl(urlTree)
  router.navigateByUrl(url);
};





