import React from 'react';

const PhoneFormatter = ({ value }) => {
  const digits = value.replace(/\D/g, "");
  const phone = digits.startsWith("8")
    ? "7" + digits.slice(1)
    : digits;

  return <span className="font-mono">{phone}</span>;
};

export default PhoneFormatter;