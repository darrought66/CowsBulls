import { Component, viewChildren } from '@angular/core';
import { Item } from '../item/item';

@Component({
  selector: 'app-secret-row',
  imports: [Item],
  templateUrl: './secret-row.html',
  styleUrl: './secret-row.css',
})
export class SecretRow {
  // The secret code is represented by the four child Item components.
  items = viewChildren(Item);

  cover() {
    for (let item of this.items()) {
      item.isCovered?.set(true);
    }
  }

  uncover() {
    for (let item of this.items()) {
      item.isCovered?.set(false);
    }
  }

  setSecretValues(vals: number[]) {
    // Caller provides 4 generated values in the range [1..6].
    for (let i = 0; i < vals.length; i++) {
      this.items()[i].value.set(vals[i]);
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
}
