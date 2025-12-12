import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultarReservasPistaComponent } from './consultar-reservas-pista.component';

describe('ConsultarReservasPistaComponent', () => {
  let component: ConsultarReservasPistaComponent;
  let fixture: ComponentFixture<ConsultarReservasPistaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsultarReservasPistaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsultarReservasPistaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
