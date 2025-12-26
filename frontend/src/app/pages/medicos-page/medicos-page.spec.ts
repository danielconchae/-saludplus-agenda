import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicosPage } from './medicos-page';

describe('MedicosPage', () => {
  let component: MedicosPage;
  let fixture: ComponentFixture<MedicosPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicosPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicosPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
