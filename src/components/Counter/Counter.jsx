import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Counter() {
    const [count, setCount] = useState(0);

    const inc = () => setCount(c => c + 1);
    const dec = () => setCount(c => (c > 0 ? c - 1 : 0));

    return (

        <div className="container-fluid mt-5 text-center">
            <div className="col-md-3 mx-auto">
                
                <h1 style={{ textAlign: "center"}}>
                    Counter
                </h1>

                {/* Box*/}
                <div
                    className="text-center mb-3"
                    style={{
                        border: '2px solid black',
                        borderRadius: '10px',
                        backgroundColor: '#85a2bf'
                    }}
                >
                    <h1>{count}</h1>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <button className="btn btn-danger w-100" onClick={inc}>+</button>
                    </div>
                    <div className="col-md-6">
                        <button className="btn btn-primary w-100" onClick={dec}>-</button>
                    </div>
                </div>

            </div>

        </div>
    );
}