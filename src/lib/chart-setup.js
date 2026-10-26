import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  ScatterController,
  Tooltip,
} from 'chart.js';

// Setup único: registra só os componentes do Chart.js realmente usados nos gráficos do
// dashboard (barras, linha/área, doughnut/anel, dispersão). Nada de "auto" import — tree-shaking.
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  DoughnutController,
  ArcElement,
  ScatterController,
  Filler,
  Tooltip,
  Legend
);

export { ChartJS };
