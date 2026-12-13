import react, { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);

    const increment = () => {
        /*
            Update function là sao: kiểu như là thay vì nó truyền trực tiếp giá trị mới count + 1 vào thì nó sẽ truyền 1 function vào để nó tự cập nhật tiếp
            * Quan trọn là giá trị state mới nhất sẽ được cập nhật cho function này
        */
        // như cái này thì bấm increment thì count vẫn + 1;
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);

        // như cái này bấm increament thì nó sẽ + 1 là cái setCount(count + 1) ở trên và + 3 theo bên dưới là 0 + 1 + 3 = 4
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);

        /*
            vd: const [cart, setCart] = useState([]);

            const addToCart = (product) => {
                setCart(prevCart => [...prevCart, product]);    
            };

            - prevCart: Danh sách sản phẩm hiện tại.
            - ...prevCart: Giữ lại các sản phẩm cũ. Spread Operator
            - product: Thêm sản phẩm mới vào cuối mảng.
            - setCart(): Cập nhật giỏ hàng.

            ////
            vd:
            const prevCart = ["Dog food", "Cat food"];
            
            const product = "Milk";

            const newCart = [...prevCart, product];

            thì kết quả log newCart là: ["Dog food", "Cat food", "Milk"]; có nghĩa là nó tạo 1 mảng mới chứa prevCart và product.
            Còn cái ...prevCart là giữ lại giá trị cũ của mảng || gọi là Spread Operator
            setCart(prevCart => [...prevCart, product]); với cái này thì ...prevCart được lấy từ cái cart khái báo trong useState. 

            - Nếu kh dùng prevCart mà kh dùng ...prevCart thì sao ? thì nó ra là [["Dog food", "Cat food"], "Milk"];
            
            - Nếu product là 1 mảng chứ kh phải là 1 biến thì sao ? const product = ["Milk", "Chicken"]; thì ["Dog food", "Cat food", ["Milk", "Chicken"]];

            - Nếu muốn thêm product mảng vô thì dùng ...product luôn :))
            
            const newCart = [...prevCart, ...product];

            ==> [
                "Dog Food",
                "Cat Food",
                "Milk",
                "Chicken"
            ]
        
            *Nói tóm lại là ...prevCart là lấy từng phần tử ra => chỉnh sử thêm bớt gì đó => gom kết quả thành mảng mới
        */
    };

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