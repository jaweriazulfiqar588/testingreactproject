import React, { useState } from "react";

export default function Show() {
  const [visible, setVisible] = useState(false);

  return (
    
    
    <div style={{ margin: "1px",textAlign: "center"}}>
 
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
      Hide and Show
      </h1>

      <span
        onClick={() => setVisible(!visible)}
        style={{
          cursor: "pointer",
          color: "blue",
          
         
        }}
      >
        Click here
        
      </span>

      {/* Hidden box */}
      {visible && (
        <div
          style={{
            marginTop: "0.5rem",
            borderRadius: "4px",
            textAlign:"center",
          }}
        >
          Register A Complaint (Overseas Pakistanis)
        </div>
      )}
      
    </div>
  );
}