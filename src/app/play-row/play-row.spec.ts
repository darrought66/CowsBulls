import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayRow } from './play-row';

describe('PlayRow', () => {
  let component: PlayRow;
  let fixture: ComponentFixture<PlayRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayRow],
    }).compileComponents();

    fixture = TestBed.createComponent(PlayRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
