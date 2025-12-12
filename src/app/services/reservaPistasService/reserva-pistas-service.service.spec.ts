import { TestBed } from '@angular/core/testing';

import { ReservaPistasServiceService } from './reserva-pistas-service.service';

describe('ReservaPistasServiceService', () => {
  let service: ReservaPistasServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReservaPistasServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
