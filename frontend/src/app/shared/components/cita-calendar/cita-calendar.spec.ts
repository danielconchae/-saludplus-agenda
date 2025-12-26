import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitaCalendar } from './cita-calendar';

describe('CitaCalendar', () => {
  let component: CitaCalendar;
  let fixture: ComponentFixture<CitaCalendar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitaCalendar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitaCalendar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
