import React from 'react';

const InputFilter = ({column, placeholder, onFilter, onInput, value}) => {
  return (
    <input
      className="border rounded px-2 py-1 text-sm"
      placeholder={placeholder}
      value={value}
      onChange={e => {
        onFilter({key: column, value: e.target.value})
        onInput(e.target.value)
      }
      }
    />
  );
};

export default InputFilter;