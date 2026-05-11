import { Component, viewChild, viewChildren, afterNextRender } from '@angular/core';
import { PlayRow } from '../play-row/play-row';
import { SecretRow } from '../secret-row/secret-row';
import { ControlRow } from '../control-row/control-row';

@Component({
  selector: 'app-play-box',
  imports: [PlayRow, SecretRow, ControlRow],
  templateUrl: './play-box.html',
  styleUrl: './play-box.css',
})
export class PlayBox {

  readonly secretRow = viewChild(SecretRow);
  readonly controlRow = viewChild(ControlRow);
  readonly rows = viewChildren(PlayRow);
  currentPlayRow = -1;

  constructor() {
    afterNextRender(() => {
      // Wait until child row queries exist, then initialize game state.
      this.onStartGame();
    });
  }

  onStartGame() {

    // remove old score and item values.
    this.clearPlayRows();

    // guessing begins in row 0. enable it and disable others.
    this.currentPlayRow = 0;
    this.rows()[0].enable();
    for(let i = 1; i < 8; i++) {
      this.rows()[i].disable();
    }

    // cover the secret code and then generate a new one.
    this.secretRow()?.cover();
    this.generateSecretCode();

    // adjust message to reflect that the game is in progress.
    this.controlRow()?.message.set("Good Luck");
  }

  // Called when a PlayRow emits onSubmitGuess.
  onAcceptGuess(playRow: PlayRow) {

    // first, prevent the user from changing the row after submitting his guess
    this.rows()[this.currentPlayRow].disable();

    // Compare player's guess against the current secret code.
    let guess = playRow.readValues();
    let answer = this.secretRow()?.readValues();
    let score = "0/0"
    
    if(answer) {
      score = this.computeScore(guess, answer);
    }
    playRow.score.set(score);

    // Player wins when all four values are exact-position matches.
    if(score == "4/0") {
      this.onPlayerWon();
      return;
    } 

    // player loses when he runs out of turns.
    if(this.currentPlayRow == 7) {
      this.onPlayerLost();
      return;
    }

    // enable the next row so the player can make his next guess.
    this.currentPlayRow += 1;
    this.rows()[this.currentPlayRow].enable();
  }

  computeScore(guess: number[], answer: number[]) {

    let bulls = 0;
    let cows = 0;

    // Bulls: right value in the right position.
    for(let i = 0; i < 4; i++) {
      if(guess[i] == answer[i])
        bulls += 1;
    }

    for(let i = 1; i <= 6; i++) {
      // Cows + bulls: total shared occurrences by value, regardless of position.
      let p = guess.filter(n => n == i).length;
      let q = answer.filter((n) => n == i).length;
      cows += Math.min(p, q);
    }

    // Remove bulls to leave only "right value, wrong position" matches.
    cows -= bulls;
 
    return bulls + "/" + cows;
  }

  onPlayerWon() {

    // adjust message to reflect that the player won the game.
    this.controlRow()?.message.set("You Won");

    // uncover the secret code.
    this.secretRow()?.uncover();
  }

  onPlayerLost() {

    // adjust message to reflect that the player lost the game.
    this.controlRow()?.message.set("You Lost");

    // uncover the secret code.
    this.secretRow()?.uncover();
  }

  // called by startGame method to initialize PlayRow data.
  clearPlayRows() {
    // set all scores to blank and all item values to 0.
    for(let row of this.rows()) {
      for (let item of row.items()) {
        item.value.set(0);
      }
      row.score.set('');
    }
  }

  // generate a random 4 digit number from the digits 1 - 6.
  generateSecretCode() {
    let secretValues = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6) + 1);
    this.secretRow()?.setSecretValues(secretValues);
  }
}
