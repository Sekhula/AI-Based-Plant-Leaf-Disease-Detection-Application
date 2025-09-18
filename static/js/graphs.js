// Function to initialize charts with REAL data
function initCharts() {
  if (typeof realData === 'undefined') {
    console.log('No data available for charts');
    return;
  }

  // Disease Distribution Chart - USING REAL DATA
  const diseaseCtx = document.getElementById('diseaseChart');
  if (diseaseCtx) {
    const diseaseLabels = Object.keys(realData.diseaseDistribution);
    const diseaseData = Object.values(realData.diseaseDistribution);
    
    new Chart(diseaseCtx, {
      type: 'pie',
      data: {
        labels: diseaseLabels,
        datasets: [{
          data: diseaseData,
          backgroundColor: [
            '#4caf50', '#ff9800', '#f44336', '#2196f3', '#9c27b0',
            '#673ab7', '#ff5722', '#009688', '#795548', '#607d8b'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Distribution of Detected Diseases'
          }
        }
      }
    });
  }
  
  // Timeline Chart - USING REAL DATA
  const timelineCtx = document.getElementById('timelineChart');
  if (timelineCtx && realData.timelineData.labels.length > 0) {
    new Chart(timelineCtx, {
      type: 'line',
      data: {
        labels: realData.timelineData.labels,
        datasets: [{
          label: 'Predictions per Day',
          data: realData.timelineData.data,
          borderColor: '#4caf50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Prediction Activity Over Time'
          }
        }
      }
    });
  }
  
  // Crop Distribution Chart - USING REAL DATA
  const cropCtx = document.getElementById('cropChart');
  if (cropCtx) {
    const cropLabels = Object.keys(realData.cropDistribution);
    const cropData = Object.values(realData.cropDistribution);
    
    new Chart(cropCtx, {
      type: 'doughnut',
      data: {
        labels: cropLabels,
        datasets: [{
          data: cropData,
          backgroundColor: ['#4caf50', '#ff9800', '#2196f3']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Predictions by Crop Type'
          }
        }
      }
    });
  }
  
  // Confidence Levels Chart - USING REAL DATA
  const confidenceCtx = document.getElementById('confidenceChart');
  if (confidenceCtx) {
    const confLabels = Object.keys(realData.confidenceDistribution);
    const confData = Object.values(realData.confidenceDistribution);
    
    new Chart(confidenceCtx, {
      type: 'bar',
      data: {
        labels: confLabels,
        datasets: [{
          label: 'Number of Predictions',
          data: confData,
          backgroundColor: '#4caf50'
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Prediction Confidence Distribution'
          }
        }
      }
    });
  }
}

// Initialize charts when the page loads
document.addEventListener("DOMContentLoaded", function() {
  initCharts();
});