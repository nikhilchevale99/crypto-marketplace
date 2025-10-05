import React, { useContext, useEffect, useState } from 'react'
import './Coin.css'
import { useParams } from 'react-router-dom'
import { CoinContext } from '../../context/CoinContext';
import LineChart from '../../components/LineChart/LineChart';
function Coin() {

  const {coinId} = useParams();
  const [coinData,setCoinData]=useState();
  const [historicalData,setHistoricaldata]=useState();
  const {currency} = useContext(CoinContext);

  const fetchCoindata = async()=>{
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}`;


try {
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
  setCoinData(data);
} catch (error) {
  console.error(error);
}

  }
 const fetHistoricalData = async () => {
  const url = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=7&interval=daily`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    console.log("Historical:", data);
    setHistoricaldata(data);
  } catch (error) {
    console.error(error);
  }
};



  useEffect(()=>{

    fetchCoindata();
    fetHistoricalData();

  },[coinId,currency])

  if(coinData,fetHistoricalData){
    return (
    <div className='coin'>
    <div className='coin-name'>
    <img src={coinData?.image?.large} alt='' />
    <p><b>{coinData?.name} {(coinData?.symbol?.toUpperCase())}</b></p>
    </div>
    <div className='coin-chart'>
<LineChart historicalData={historicalData}/>
    </div>

    <div className='coin-info'>
    <ul>
      <li>Crypto Market Rank</li>
   <li>{coinData?.market_cap_rank ?? "N/A"}</li>

    </ul>
    <ul>
      <li>Current Price</li>
  <li>Price: {coinData?.market_data?.market_cap?.usd ?? "Loading..."}</li>

</ul>
<ul>
      <li>24 Hour high </li>
   <li>{currency.symbol} {coinData?.market_data?.high_24h?.[currency.name]?.toLocaleString() ?? "Loading..."}</li>

    </ul>
    <ul>
      <li>24 Hour low </li>
   <li>{currency.symbol} {coinData?.market_data?.low_24h?.[currency.name]?.toLocaleString() ?? "Loading..."}</li>

    </ul>
    </div>

    </div>
  )
    
  }else{
    return (
    <div className='spinner'>
    <div className='spin'>


    </div>
    
    </div>
  )
  }
  
}

export default Coin