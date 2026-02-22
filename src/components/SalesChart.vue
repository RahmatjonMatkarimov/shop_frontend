<template>
  <div class="h-[300px] w-full">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'vue-chartjs'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface Props {
  data: {
    label: string
    revenue: number
    profit: number
    expense: number
  }[]
}

const props = defineProps<Props>()
 
const chartData = computed(() => ({
  labels: props.data.map(d => d.label),
  datasets: [
    {
      label: 'Tushum',
      backgroundColor: 'rgba(79, 70, 229, 0.05)',
      borderColor: '#4f46e5',
      data: props.data.map(d => d.revenue),
      fill: true,
      tension: 0.1,
      pointRadius: 4,
      pointBackgroundColor: '#4f46e5',
    },
    {
      label: 'Xarajat',
      backgroundColor: 'transparent',
      borderColor: '#ef4444',
      data: props.data.map(d => d.expense),
      fill: false,
      tension: 0.1,
      pointRadius: 4,
      pointBackgroundColor: '#ef4444',
      borderDash: [5, 5],
    },
    {
      label: 'Foyda',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      borderColor: '#10b981',
      data: props.data.map(d => d.profit),
      fill: true,
      tension: 0.1,
      pointRadius: 4,
      pointBackgroundColor: '#10b981',
    }
  ]
}))
 
const chartOptions: any = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        usePointStyle: true,
        boxWidth: 6,
        font: {
          size: 12,
          weight: 'bold'
        }
      }
    },
    tooltip: {
      mode: 'index' as const,
      intersect: false,
      padding: 12,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      titleColor: '#1f2937',
      bodyColor: '#4b5563',
      borderColor: '#e5e7eb',
      borderWidth: 1,
      usePointStyle: true,
      callbacks: {
        label: function(context: any) {
          let label = context.dataset.label || '';
          if (label) {
            label += ': ';
          }
          if (context.parsed.y !== null) {
            label += new Intl.NumberFormat('uz-UZ', { 
              style: 'currency', 
              currency: 'UZS',
              maximumFractionDigits: 0 
            }).format(context.parsed.y);
          }
          return label;
        }
      }
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        font: {
          size: 11
        }
      }
    },
    y: {
      beginAtZero: true,
      grid: {
        borderDash: [4, 4],
        color: '#f3f4f6'
      },
      ticks: {
        font: {
          size: 11
        },
        callback: (value: any) => {
          if (value >= 1000000) return (value / 1000000) + 'M'
          if (value >= 1000) return (value / 1000) + 'k'
          return value
        }
      }
    }
  }
}
</script>
