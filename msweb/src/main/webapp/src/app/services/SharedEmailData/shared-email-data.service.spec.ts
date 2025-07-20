import { TestBed } from '@angular/core/testing';

import { SharedEmailDataService } from './shared-email-data.service';

describe('SharedEmailDataService', () => {
  let service: SharedEmailDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedEmailDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
