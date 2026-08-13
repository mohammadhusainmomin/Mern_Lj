import React, { useMemo, useState } from "react";

const PerformanceOpt = () => {
    const [number, setNumber] = useState(1);
    const [count, setCount] = useState(0);

    const calculateSquare = (num) => {
        console.log("Heavy calculation running...");

        let result ;

        for (let i = 0; i < 100000000; i++) {
            result = num * num;
        }

        return result;
    };

    const square = useMemo(() => {
        return calculateSquare(number);
    }, [number]);

    return (
        <div>
            <h1>Performance Optimization</h1>

            <input
                type="number"
                value={number}
                onChange={(e) => setNumber(Number(e.target.value))}
            />

            <h2>Square: {square}</h2>

            <button onClick={() => setCount(count + 1)}>
                Count: {count}
            </button>
        </div>
    );
};

export default PerformanceOpt;
