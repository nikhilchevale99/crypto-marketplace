import React, { useEffect, useState } from 'react'
import Chart from 'react-google-charts'

const LineChart = ({ historicalData }) => {
  const [data, setData] = useState([["Date", "Prices"]]);

  useEffect(() => {
    if (historicalData?.prices) {
      const chartData = historicalData.prices.map(item => {
        return [new Date(item[0]), item[1]]; // ✅ Date object for x-axis
      });
      setData([["Date", "Prices"], ...chartData]);
    }
  }, [historicalData]);

  return (
    <Chart
        chartType='LineChart'
        data={data}
        height="100%"
        legendToggle
    />

    
  )
}

export default LineChart
