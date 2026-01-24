import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { BarChart } from '../../components/bar-chart/bar-chart';
import { ChartForm } from '../../components/chart-form/chart-form';
import { WebSocketConnectionService } from '../../../web-sockets/services/web-socket-connection.service';

@Component({
  selector: 'app-chart-page',
  imports: [BarChart, ChartForm],
  templateUrl: './chart-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartPage {
  public websocketService = inject(WebSocketConnectionService);

  chartData = computed(() => ({
    labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
    datasets: [
      {
        label: 'Votos',
        data: [1, 2, 3, 4, 5],
      },
    ],
  }));
}
