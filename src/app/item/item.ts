import { Component, model } from '@angular/core';

@Component({
  selector: 'app-item',
  imports: [],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item {

  // normally an item responds to clicks by incrementing its value. when locked
  // then it stops responding to clicks. note that value can still be set by the
  // setValue method. 
  isLocked = model<boolean>();

  // normally an item displays an image associated to its value. when covered
  // then it displays the cover image.
  isCovered = model<boolean>();

  // each item has a value 1 to 7. 0 plays the role similar to null.
  value = model<number>(0);

  // iterate through the values 1 through 7, then back to 1.
  rotate() {
    let val = this.value();
    val += 1;
    if(val == 7) {
      val = 1;
    }
    this.value.set(val);
  }
}
