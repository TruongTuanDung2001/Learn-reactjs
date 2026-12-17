import {useState, useEffect} from 'react';

function MyComponent3(){
    const [count, setCount] = useState(0);
    const [color, setColor] = useState("green");

    // useEffect: xử lý công việc cần thực hiện sau khi component render hoặc dữ liệu thay đổi
    // là mới đầu render giao diện thì nó chạy lần đầu, rồi nếu dữ liệu thay đổi thì nó sẽ chạy
    useEffect(() => {
        document.title = `Hello World !!! Count ${count} ${color}`;
    }, [count, color]);
    // cái mảng sau dấu , là: [dependencies]: Mảng theo dõi những giá trị mà Effect phụ thuộc vào.
    // nếu mình kh để [] đó thì nó cứ chạy khi có thay đổi thôi
    // nếu mình để mảng rỗng thì nó chạy 1 lần duy nhất khi render ra giao diện lần đầu, thường là để render ra api dữ liệu

    // nếu như thêm giá trị count vào thì chạy lần đầu và khi count thay đổi thì mới chạy useEffect.


    //
    function addCount(){
        setCount(c => c + 1);
    }

    //
    function removeCount(){
        setCount(c => c - 1);
    }

    //
    function changeColor(){
        setColor(c => c === "green" ? "red" : "green");
    }

    //
    return(
        <>
            <p style={{ color: color }}>Count: {count}</p>
            <button onClick={addCount}>Add count</button>
            <button onClick={removeCount}>Remove count</button>
            <button onClick={changeColor} >Change Color</button>
        </>
    )
}

export default MyComponent3;