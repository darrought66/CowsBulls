import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayBox } from './play-box';
import { PlayRow } from '../play-row/play-row';
import { SecretRow } from '../secret-row/secret-row';
import { ControlRow } from '../control-row/control-row';

describe('PlayBox', () => {
  let component: PlayBox;
  let fixture: ComponentFixture<PlayBox>;
  let rows: readonly PlayRow[];
  let secretRow: SecretRow;
  let controlRow: ControlRow;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayBox],
    }).compileComponents();

    fixture = TestBed.createComponent(PlayBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    rows = component.rows();
    secretRow = component.secretRow()!;
    controlRow = component.controlRow()!;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('computeScore should return expected bulls and cows', () => {
    expect(component.computeScore([1, 2, 3, 4], [1, 2, 3, 4])).toBe('4/0');
    expect(component.computeScore([1, 2, 3, 4], [4, 3, 2, 1])).toBe('0/4');
    expect(component.computeScore([1, 1, 2, 2], [1, 2, 1, 2])).toBe('2/2');
  });

  it('onStartGame should enable only first row and reset board state', () => {
    rows[0].items()[0].value.set(6);
    rows[0].score.set('2/1');

    component.onStartGame();

    expect(component.currentPlayRow).toBe(0);
    expect(rows[0].disabled()).toBe(false);
    expect(rows[1].disabled()).toBe(true);
    expect(rows[7].disabled()).toBe(true);
    expect(rows[0].score()).toBe('');
    expect(rows[0].items()[0].value()).toBe(0);
    expect(controlRow.message()).toBe('Good Luck');
  });

  it('should accept partial guesses containing 0 and advance to next row', () => {
    secretRow.setSecretValues([1, 2, 3, 4]);

    rows[0].items()[0].value.set(0);
    rows[0].items()[1].value.set(2);
    rows[0].items()[2].value.set(0);
    rows[0].items()[3].value.set(4);

    component.onAcceptGuess(rows[0]);

    expect(rows[0].score()).toBe('2/0');
    expect(rows[0].disabled()).toBe(true);
    expect(component.currentPlayRow).toBe(1);
    expect(rows[1].disabled()).toBe(false);
  });

  it('should mark win and uncover secret on score 4/0', () => {
    secretRow.setSecretValues([1, 2, 3, 4]);

    rows[0].items()[0].value.set(1);
    rows[0].items()[1].value.set(2);
    rows[0].items()[2].value.set(3);
    rows[0].items()[3].value.set(4);

    component.onAcceptGuess(rows[0]);

    expect(rows[0].score()).toBe('4/0');
    expect(controlRow.message()).toBe('You Won');
    expect(secretRow.items().every((item) => item.isCovered() === false)).toBe(true);
  });

  it('should mark loss on row 8 miss and uncover secret', () => {
    component.currentPlayRow = 7;
    rows[7].enable();
    secretRow.setSecretValues([1, 2, 3, 4]);

    rows[7].items()[0].value.set(6);
    rows[7].items()[1].value.set(6);
    rows[7].items()[2].value.set(6);
    rows[7].items()[3].value.set(6);

    component.onAcceptGuess(rows[7]);

    expect(rows[7].score()).toBe('0/0');
    expect(controlRow.message()).toBe('You Lost');
    expect(secretRow.items().every((item) => item.isCovered() === false)).toBe(true);
  });
});
