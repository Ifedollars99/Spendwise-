export const getChartColors = (theme = 'light') => {
  if (theme === 'dark') {
    return {
      income: '#6fcaa3',
      incomeSoft: '#2f6a55',
      expense: '#8ea4b6',
      expenseSoft: '#5b6f80',
      grid: '#202c26',
      axis: '#84918a',
      cursor: 'rgba(255, 255, 255, 0.04)',
      surface: '#111815',
      line: '#8cd8b6',
      lineSoft: '#8cd8b6',
      donutTrack: '#1a2520',
    }
  }

  return {
    income: '#8fd4b6',
    incomeSoft: '#c9ebdc',
    expense: '#203f4e',
    expenseSoft: '#6c8492',
    grid: '#eae7df',
    axis: '#8a948f',
    cursor: 'rgba(20, 35, 30, 0.035)',
    surface: '#ffffff',
    line: '#1c5d4a',
    lineSoft: '#1c5d4a',
    donutTrack: '#f0eee8',
  }
}
