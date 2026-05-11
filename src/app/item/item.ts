import { Component, model } from '@angular/core';

@Component({
  selector: 'app-item',
  imports: [],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item {

  // Locked items ignore click rotation, but code can still set value directly.
  isLocked = model<boolean>();

  // Covered items hide their value image and display cover.png instead.
  isCovered = model<boolean>();

  // Valid gameplay values are 1..6. Value 0 is the initial "unset" state.
  value = model<number>(0);

  // Rotate through 1..6; if current value is 0, next value becomes 1.
  rotate() {
    let val = this.value();
    val += 1;
    if(val == 7) {
      val = 1;
    }
    this.value.set(val);
  }
}
