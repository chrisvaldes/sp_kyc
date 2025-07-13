import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { configurationResolver } from './configuration.resolver';

describe('configurationResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => configurationResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
