"use client";
import { useState } from "react";



export default function CounterPage() {


const[count, setCount] = useState(0);

return(

    <div>

        <h1 className="text-center p-5 m-5 color-red-500 x-5 color">{count}</h1>

        <button onClick={() => setCount(count + 1 )} className="text-center p-5 m-5 color-red-500 x-5"> Increase </button>
    </div>
)


}