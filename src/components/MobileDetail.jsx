import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function MobileDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);


  console.log(id,"id from id")

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setItem(data?.products));
  }, [id]);
  if (!item) return


console.log(item,"item from dummy api")

  return (
<>


{
    item && (<div className="container">
      <button className="btn btn-dark" onClick={()=>navigate("/products/mobiles")}>
          Back
        </button>
        
          <div className=" mt-3 card p-3">

        
        <h4>Product Details</h4>

        <p><b>Title:</b> {item[0].title}</p>
        <p><b>Brand:</b> {item.brand}</p>
        <p><b>Category:</b> {item.category}</p>
        <p><b>Price:</b> {item.price}</p>
        <p><b>Rating:</b> {item.rating || "na"}</p>

      
    </div>

    </div>

    )
}
  
</>

    
  );
}




