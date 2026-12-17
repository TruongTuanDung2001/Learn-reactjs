import {useState, useEffect} from 'react';

function MyComponent3(){
    const [count, setCount] = useState(0);

    // useEffect: xử lý công việc cần thực hiện sau khi component render hoặc dữ liệu thay đổi
    useEffect(() => {
        document.title = `Hello World !!!`;
    },)

    //
    function addCount(){
        setCount(c => c + 1);
    }
    return(
        <>
            <p>Count: {count}</p>
            <button onClick={addCount}>Add count</button>
        </>
    )
}

export default MyComponent3;