import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayBox } from './play-box';

describe('PlayBox', () => {
  let component: PlayBox;
  let fixture: ComponentFixture<PlayBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayBox],
    }).compileComponents();

    fixture = TestBed.createComponent(PlayBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
