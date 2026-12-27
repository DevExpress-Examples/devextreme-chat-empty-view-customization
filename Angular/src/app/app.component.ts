import { Component } from '@angular/core';
import { DxChatModule, DxTileViewModule } from 'devextreme-angular';

@Component({
  selector: 'app-root',
  imports: [DxChatModule, DxTileViewModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  tiles = [{
    emoji: '🗓️',
    text: 'View Available Vacation Days',
  }, {
    emoji: '🎉',
    text: 'List Upcoming Holidays',
  }, {
    emoji: '📄',
    text: 'Submit a Vacation Request',
  }];
}
