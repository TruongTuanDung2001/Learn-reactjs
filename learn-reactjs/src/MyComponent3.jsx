import {useState, useEffect} from 'react';

function MyComponent3(){
    const [count, setCount] = useState(0);

    // useEffect: xử lý công việc cần thực hiện sau khi component render hoặc dữ liệu thay đổi
    // là mới đầu render giao diện thì nó chạy lần đầu, rồi nếu dữ liệu thay đổi thì nó sẽ chạy
    useEffect(() => {
        document.title = `Hello World !!! Count ${count}`;
    }, []);
    // cái mảng sau dấu , là: [dependencies]: Mảng theo dõi những giá trị mà Effect phụ thuộc vào.
    // nếu mình kh để [] đó thì nó cứ chạy khi có thay đổi thôi
    // nếu mình để mảng rỗng thì nó chạy 1 lần duy nhất khi render ra giao diện lần đầu, thường là để render ra api dữ liệu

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