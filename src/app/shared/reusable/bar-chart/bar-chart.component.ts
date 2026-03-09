import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
  }[];
}

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="chart-container">
      <div class="chart-y-axis">
        <span>{{ yMax }}</span>
        <span>{{ yMax / 2 }}</span>
        <span>0</span>
      </div>
      <div class="chart-plot-area">
        <div class="bar-chart">
          <div *ngFor="let value of data?.datasets?.[0]?.data; let i = index" class="bar-col">
            <div class="bar-wrapper" [style.height]="getBarHeight(value) + '%'">
              <div class="bar tooltip">
                <span class="tooltip-text">{{ value }}</span>
              </div>
            </div>
            <span class="label">{{ data?.labels?.[i] }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .chart-container {
      height: 250px;
      display: flex;
      gap: 1rem;
      padding: 1rem 0;
    }
    .chart-y-axis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      color: var(--text-muted);
      font-size: 0.75rem;
      font-weight: 600;
      padding-bottom: 24px; /* offset for x-axis labels */
    }
    .chart-plot-area {
      flex-grow: 1;
      border-left: 2px solid var(--border);
      border-bottom: 2px solid var(--border);
      position: relative;
    }
    .bar-chart {
      display: flex;
      justify-content: space-around;
      align-items: flex-end;
      width: 100%;
      height: 100%;
      position: absolute;
      bottom: -24px; /* match x-axis label offset */
      left: 0;
    }
    .bar-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      height: calc(100% - 24px);
      flex: 1;
      justify-content: flex-end;
    }
    .bar-wrapper {
      width: 40px;
      display: flex;
      align-items: flex-end;
      min-height: 2px;
    }
    .bar {
      width: 100%;
      height: 100%;
      background-color: var(--primary);
      border-radius: 4px 4px 0 0;
      transition: height 0.3s ease;
      cursor: pointer;

      &:hover {
        opacity: 0.8;
      }
    }
    .label {
      font-size: 0.75rem;
      color: var(--text-muted);
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    /* Simple Tooltip */
    .tooltip {
      position: relative;
    }
    .tooltip .tooltip-text {
      visibility: hidden;
      background-color: black;
      color: #fff;
      text-align: center;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.75rem;
      position: absolute;
      z-index: 1;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      margin-bottom: 5px;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .tooltip:hover .tooltip-text {
      visibility: visible;
      opacity: 1;
    }
  `]
})
export class BarChartComponent implements OnChanges {
  @Input() data: ChartData | null = null;
  @Input() yMaxLimit?: number;

  yMax: number = 100;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data) {
      const allValues = this.data.datasets[0].data;
      if (allValues && allValues.length) {
        // Find max to scale appropriately, default fallback 10
        const dataMax = Math.max(...allValues);
        this.yMax = this.yMaxLimit !== undefined ? this.yMaxLimit : Math.ceil(dataMax * 1.2);
        if (this.yMax === 0) this.yMax = 10;
      }
    }
  }

  getBarHeight(value: number): number {
    if (!this.yMax) return 0;
    const percentage = (value / this.yMax) * 100;
    return Math.min(percentage, 100); 
  }
}
