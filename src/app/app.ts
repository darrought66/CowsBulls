import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayBox } from './play-box/play-box';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PlayBox],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('CowsBulls');
}
