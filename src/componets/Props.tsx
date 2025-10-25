import React from "react";

type PropsType = {
  name: string;
  age: number;
  color?: string;
};

const Props: React.FC<PropsType> = ({ name, age, color }) => {
  return (
    <div>
      <h1>Name: {name}</h1>
      <h2>Age: {age}</h2>
      {color && <h3>Color: {color}</h3>}
    </div>
  );
};

export default Props;
