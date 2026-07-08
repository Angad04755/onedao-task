import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";
import Card from "../../ui/Card";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const StatisticsChart = () => {
  const data = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],

    datasets: [
      {
        label: "Orders",

        data: [120, 190, 150, 260, 210, 320, 290, 340, 310, 380, 420, 460],

        borderColor: "#4F46E5",

        backgroundColor: "rgba(79,70,229,.12)",

        fill: true,

        pointBackgroundColor: "#4F46E5",

        pointBorderWidth: 3,

        pointRadius: 5,

        tension: 0.4,
      },

      {
        label: "Completed",

        data: [100, 170, 130, 230, 190, 280, 260, 300, 290, 340, 390, 430],

        borderColor: "#10B981",

        backgroundColor: "transparent",

        pointBackgroundColor: "#10B981",

        pointRadius: 5,

        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    interaction: {
      mode: "index" as const,
      intersect: false,
    },

    // plugins: {
    //   legend: {
    //     position: "top" as const,

    //     labels: {
    //       usePointStyle: true,
    //       boxWidth: 8,
    //       padding: 20,
    //     },
    //   },

    //   tooltip: {
    //     backgroundColor: "#111827",

    //     padding: 12,

    //     displayColors: true,
    //   },
    // },

    scales: {
      x: {
        grid: {
          display: false,
        },

        ticks: {
          color: "#6B7280",
        },
      },

      y: {
        beginAtZero: true,

        ticks: {
          color: "#6B7280",
        },

        grid: {
          color: "#E5E7EB",
        },
      },
    },
  };

  return (
    <Card className="p-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-xl font-semibold">
            Statistics
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Monthly orders overview
          </p>

        </div>

        <select className="border rounded-lg px-3 py-2 text-sm outline-none">

          <option>2025</option>

          <option>2024</option>

          <option>2023</option>

        </select>

      </div>

      <div className="h-[380px]">

        <Line
          data={data}
          options={options}
        />

      </div>

    </Card>
  );
};

export default StatisticsChart;