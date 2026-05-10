import { Component, model, output } from '@angular/core';

@Component({
  selector: 'app-control-row',
  imports: [],
  templateUrl: './control-row.html',
  styleUrl: './control-row.css',
})
export class ControlRow {

  // appears on left side of control row
  message = model<string>("Good Luck");

  // event for button on right side of control row.
  onStartGame = output<void>();

  startGame() {
    this.onStartGame.emit();
  }
}
