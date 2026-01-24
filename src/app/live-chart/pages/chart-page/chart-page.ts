import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { BarChart } from '../../components/bar-chart/bar-chart';
import { ChartForm } from '../../components/chart-form/chart-form';
import { WebSocketConnectionService } from '../../../web-sockets/services/web-socket-connection.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-chart-page',
  imports: [BarChart, ChartForm],
  templateUrl: './chart-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartPage implements OnInit, OnDestroy {
  public websocketService = inject(WebSocketConnectionService);
  public onMessageSubscription: Subscription | null = null;

  chartData = computed(() => ({
    labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
    datasets: [
      {
        label: 'Votos',
        data: [1, 2, 3, 4, 5],
      },
    ],
  }));

  ngOnInit(): void {
    this.onMessageSubscription = this.websocketService.onMessage.subscribe((message) => {
      console.log({ message });
    });
  }

  ngOnDestroy(): void {
    this.onMessageSubscription?.unsubscribe();
  }
}
