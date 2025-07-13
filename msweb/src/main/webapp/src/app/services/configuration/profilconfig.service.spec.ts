import { TestBed } from '@angular/core/testing';

import { ProfilconfigService } from './profilconfig.service';

describe('ProfilconfigService', () => {
  let service: ProfilconfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProfilconfigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
