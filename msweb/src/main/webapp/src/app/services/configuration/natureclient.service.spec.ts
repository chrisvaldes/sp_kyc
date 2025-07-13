import { TestBed } from '@angular/core/testing';

import { NatureclientService } from './natureclient.service';

describe('NatureclientService', () => {
  let service: NatureclientService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NatureclientService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
