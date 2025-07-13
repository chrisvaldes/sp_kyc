import { TestBed } from '@angular/core/testing';

import { ValeurChampService } from './valeur-champ.service';

describe('ValeurChampService', () => {
  let service: ValeurChampService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ValeurChampService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
