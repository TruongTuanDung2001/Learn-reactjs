import react, {useState, useEffect, useRef} from 'react';

function MyComponent4(){
    const ref = useRef(0);

    //
    function handleClick(){
        ref.current++;
        console.log(ref.current);
        
    }

    useEffect(() => {
        // render ra 2 lần 
        console.log("COMPONENT RENDER");
    })

    //
    return (
        <>
            <button onClick={handleClick}>
                Click me
            </button>
            <span>Ref current click = {ref.current}</span>
        </>
    );
}

export default MyComponent4;