import { Component, inject, input } from '@angular/core';
import { ChartFormRow } from '../chart-form-row/chart-form-row';
import { Party } from '../../../types';
import { WebSocketConnectionService } from '../../../web-sockets/services/web-socket-connection.service';

@Component({
  selector: 'chart-form',
  imports: [ChartFormRow],
  templateUrl: './chart-form.html',
  styleUrls: ['./chart-form.css'],
})
export class ChartForm {
  public parties = input.required<Party[]>();
  private websocketService = inject(WebSocketConnectionService);

  incrementVotes(party: Party) {
    this.websocketService.sendMessage({
      type: 'INCREMENT_VOTES',
      payload: {
        id: party.id,
      },
    });
  }

  decrementVotes(party: Party) {
    this.websocketService.sendMessage({
      type: 'DECREMENT_VOTES',
      payload: {
        id: party.id,
      },
    });
  }

  deleteParty(party: Party) {
    this.websocketService.sendMessage({
      type: 'DELETE_PARTY',
      payload: {
        id: party.id,
      },
    });
  }

  updateParty(party: Party) {
    this.websocketService.sendMessage({
      type: 'UPDATE_PARTY',
      payload: party,
    });
  }

  private getRandomHexColor() {
    return (
      '#' +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, '0')
    );
  }

  addParty() {
    this.websocketService.sendMessage({
      type: 'ADD_PARTY',
      payload: {
        borderColor: this.getRandomHexColor(),
        color: this.getRandomHexColor(),
        name: 'Nuevo partido',
        votes: 0,
      },
    });

    // name: 'Nuevo partido'
    // color: this.getRandomHexColor()
  }
}
