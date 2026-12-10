import react, { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);

    const decrement = () =>  setCount(count - 1);

    /*
        Tại sao kh gán count = 0 được ?
        - không nên gán count trực tiếp như v
        - ở trên khai báo const [count, setCount] nên kh thể đổi được :)) .
        - nếu ở trên đổi là let thì có thể thay đổi được nhưng không nên gán trực tiếp như v.
    */
    // const reset = () => setCount(count = 0);
    const reset = () => setCount(0);

    // 
    const styles = {
        color: "blue", 
        backgroundColor: "red",
        fontSize: "20px",
        padding: "10px 20px",
        margin: "10px",
    }
    return (
        <>
            <h1>Game Count Numbers: {count}</h1>
            <button style={styles} onClick={increment}>Increase</button>
            <button style={styles} onClick={reset}>Reset</button>
            <button style={styles} onClick={decrement}>Descrease</button>
        </>
    );
}

export default Counter;