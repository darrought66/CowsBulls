import { Component, input, output, model, viewChildren } from '@angular/core';
import { Item } from '../item/item';

@Component({
  selector: '[app-play-row]',
  imports: [Item],
  templateUrl: './play-row.html',
  styleUrl: './play-row.css',
})
export class PlayRow {
  // the purpose of a PlayRow is to allow the user to enter a guess.

  // every row has a score. its value is set once the guess is submitted.
  score = model<string>();

  // there are 8 PlayRows and they are numbered 1 to 8.
  count = input<string>();

  // the items and button can be disabled .
  disabled = model<boolean>(false);

  // event for Guess button is pressed
  onSubmitGuess = output<void>();

  // a PlayRow has 4 Items
  items = viewChildren(Item);

  // enable all items.
  enable() {
    this.disabled.set(false); 
      for (let item of this.items()) {
        item.isLocked.set(false);
      }
  }

  // disable all items.
  disable() {
    this.disabled.set(true);
      for (let item of this.items()) {
        item.isLocked.set(true);
      }
  }

  // read all item values into an array.
  readValues() {
      let vals: number[] = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) {
      vals[i] = this.items()[i].value();
    }
      return vals;
  }

  // trigger event from button press.
  submitGuess() {
    this.onSubmitGuess.emit();
  }

  // increment value, which causes an image update. 
  rotate(child: Item) {
    child.rotate();
  }
}
