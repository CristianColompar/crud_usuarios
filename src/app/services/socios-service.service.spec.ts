import { TestBed } from '@angular/core/testing';

import { SociosServiceService } from './socios-service.service';

describe('SociosServiceService', () => {
  let service: SociosServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SociosServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
