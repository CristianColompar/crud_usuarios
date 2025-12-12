import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservarPistaComponent } from './reservar-pista.component';

describe('ReservarPistaComponent', () => {
  let component: ReservarPistaComponent;
  let fixture: ComponentFixture<ReservarPistaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReservarPistaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservarPistaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
