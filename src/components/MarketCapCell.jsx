import React from 'react';

const MarketCapCell = ({ value }) => {
  if (value >= 1e9) return <b>{(value / 1e9).toFixed(1)}B</b>;
  if (value >= 1e6) return <b>{(value / 1e6).toFixed(1)}M</b>;
  return <b>{value}</b>;
};


export default MarketCapCell;