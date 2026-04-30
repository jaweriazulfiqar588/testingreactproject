import React, { useState } from "react";

export default function InputList() {
  const [inputs, setInputs] = useState([""]);

  const handleAdd = (index) => {
    const newInputs = [...inputs];
    newInputs.splice(index + 1, 0, "");
    setInputs(newInputs);
  };

  const handleRemove = (index) => {
    const newInputs = inputs.filter((_, i) => i !== index);
    setInputs(newInputs.length ? newInputs : [""]);
  };

  const handleChange = (index, value) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  return (
    <div>
      {inputs.map((value, index) => (
        <div
          key={index}
          style={{ display: "flex", alignItems: "center", gap: "5px" }}
        >
          <input
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
          />

          <div
            onClick={() => handleAdd(index)}
            onContextMenu={(e) => {
              e.preventDefault(); 
              handleRemove(index);
            }}
            style={{
              border: "1px solid black",
            }}
          >
            add
          </div>
            <button onClick={() => handleAdd(index)}>+</button>
          <button onClick={() => handleRemove(index)}>-</button>
        </div>
      ))}
    </div>
  );
}
