import React from 'react';

const CountryBadges = ({ value }) => {
  return (
    <div className="flex gap-1 flex-wrap">
      {value.map(country => (
        <span
          key={country}
          className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full"
        >
          {country}
        </span>
      ))}
    </div>
  );
};

export default CountryBadges;