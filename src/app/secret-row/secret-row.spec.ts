import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretRow } from './secret-row';

describe('SecretRow', () => {
  let component: SecretRow;
  let fixture: ComponentFixture<SecretRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecretRow],
    }).compileComponents();

    fixture = TestBed.createComponent(SecretRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
