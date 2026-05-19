"use client";
export default function Test() {

    function handleClick(){

        alert("Button clicked");

    }

    return(

        <div>

            <h1 className="text-center p-5 m-5">this is the test page for event handling </h1>
            <button onClick={handleClick} className="text-center p-5 m-5 color-red-500 x-5">click me please !!</button>
        </div>
    )
}