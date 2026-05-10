import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlRow } from './control-row';

describe('ControlRow', () => {
  let component: ControlRow;
  let fixture: ComponentFixture<ControlRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlRow],
    }).compileComponents();

    fixture = TestBed.createComponent(ControlRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
