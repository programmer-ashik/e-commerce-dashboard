import React from "react";
import YearPicker from "react-year-picker";
const Yearselect = () => {
  const handleChange = (year) => {
    console.log(year);
  };

  return <YearPicker onChange={handleChange} />;
};

export default Yearselect;
