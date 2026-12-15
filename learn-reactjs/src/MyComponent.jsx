import React, {useState} from "react";

function MyComponent(){
    const [name, setName] = useState("GunD");
    const [age, setAge] = useState(0);
    const [haveMonney, setHaveMoney] = useState(false);

    const [quantity, setQuantity] = useState(1);
    
    const [comment, setComment] = useState("");

    const [payment, setPayment] = useState("");

    const [shipping, setShipping] = useState("");

    const updateName = () => {
        setName("Truong Tuan Dung");
    }

    const incrementAge = () => {
        //2 cách để thay đổi giá trị State
        setAge(age + 1);
        setAge(age => age + 1);

        /*
            Tại sao kh dùng được setAge( age++ );thay sau khi chạy ||| hay setAge( ++age ); thay xong mới chạy
            vì age là state của react, như ở trên là vi phạm quy tắc mute state trức tiếp
        */
    }

    const toggleHaveMoney = () => {
        // cái '!' sử dụng được nha, để nó nghịch lại cái true or false thôi, không phải sợ mute state.
        setHaveMoney(!haveMonney);
    }


    //
    function handleNameChange(event){
        setName(event.target.value);
    }

    //
    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }

    //
    function handleCommentChange(event){
        setComment(event.target.value);
    }

    //
    function handlePaymentChange(event){
        setPayment(event.target.value);
    }

    //
    function handleShippingChange(event){
        setShipping(event.target.value);
    }

    // Update object
    const [car, setCar] = useState(
        {
            years: 2022, 
            make: "Ford",
            model: "Mustang"
        }
    );

    //
    function handleYearsChange(event){

        // giá trị thẻ input thay đổi thì cập nhật state
        setCar(c => ({...c, years: event.target.value}));
        // c là state chuyền vào, ...c là tách từng phần tử
        // years: event.target.value là gán giá trị tartget vào years

        // nếu không muốn dùng dấu ngoặc ()
        // setCar(c => {return {...c, years: event.target.value}});

        // tách {} car ra từng phần tử => ghi đè thuộc tính years.
        // setCar({...car, years: 2027});
        
    }

    function handleMakeChange(event){
        setCar(c => ({...c, make: event.target.value}));

        // setCar({...car, make: event.target.value});
    }

    function handleModelChange(event){
        setCar(c => {return {...c, model: event.target.value}});

        // setCar({...car, model: event.target.value});
    }

    // Cái chỗ event là để lấy sự kiện của đối tượng chạy hàm, có thể để tên khác như red.target.value vẫn sử dụng được nhưng nên để là e hoặc event
    // Nếu để 2 đối tượng (event, property) thì event vẫn chạy như bình thường, còn property là để thay đổi giá trị.


    // Update array
    const [foods, setFoods] = useState(["Banana", "Apple", "Orange"]);

    //
    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        setFoods(f => ([...f, newFood]));
        document.getElementById("foodInput").value = "";
    }

    //
    function handleSubmitInput(event){
        if(event.key === "Enter"){
            handleAddFood();
        }
    }

    //
    function handleRemoveFood(index){
        // element là các phần tử con của mảng food
        // i là vị trí của element đó trong mảng
        // còn 1 biến array nữa là mảng ban đầu đang được duyệt
        
        // * như bên dưới kh cần dùng element thì để _ có nghĩa là giá trị kh sử dụng đến
        // filter là lọc mảng trả về mảng mới với các phần thử thỏa điều kiện là true
        setFoods(foods.filter((_, i) => i !== index));
        // setFoods( foods.filter((element, i) => i !== index) );
    }

    return (
        <>
            <h1>Information user:</h1>

            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>

            <p>Age: {age}</p>
            <button onClick={incrementAge}>Set Age</button>

            <p>Have monney: {haveMonney ? "Yes" : "No"}</p>
            <button onClick={toggleHaveMoney}>Check Money Now .</button>

            <div className="onChange">
                <h1>On change nè</h1>
                <input type="text" value={name} onChange={handleNameChange} />
                <p>Name: {name}</p>

                <input type="number" onChange={handleQuantityChange} value={quantity} />
                <p>Quantity: {quantity}</p>

                <textarea value={comment} onChange={handleCommentChange} placeholder="Enter delivery instructions"></textarea>
                <p>Comment: {comment}</p>

                <select value={payment} onChange={handlePaymentChange}>
                    <option value="">Select an option</option>
                    <option value="Visa">Visa</option>
                    <option value="Mastercard">Mastercard</option>
                    <option value="Giftcard">Giftcard</option>
                </select>
                <p>Payment: {payment}</p>

                {/* Checked là để kiểm tra check cái nút tròn á, nếu đúng là true thì nó chọn vô thôi */}
                <label>
                    <input type="radio" value="Pick Up" checked={shipping === "Pick Up"} onChange={handleShippingChange}/>
                    Pick Up
                </label>
                <label>
                    <input type="radio" value="Delivery" checked={shipping === "Delivery"} onChange={handleShippingChange}/>
                    Delivery
                </label>
                <p>Shipping: {shipping}</p>


            {/* update object */}
                <h1>Update object</h1>
                <p>Your favorite car is: {car.years} {car.make} {car.model}</p>

                <input type="number" value={car.years} onChange={handleYearsChange} /> <br />
                <input type="text" value={car.make} onChange={handleMakeChange} />  <br />
                <input type="text" value={car.model} onChange={handleModelChange} /> <br />
            </div>

            {/* update array */}
            <h1>Update Array</h1>
            <h2>List of food</h2>
            <ul>
                {/* Khi gọi hàm cần truyền tham số vào thì dùng arrow function, react sẽ nhận 1 hàm callback và sẽ chạy khi click */}
                {/* Viết như này là chỉ tạo ra hàm mới chứ chưa chạy */}
                {foods.map((f, i) => (<li key={i} onClick={() => handleRemoveFood(i)} > {f} </li>))}

                {/* khi gọi hàm không cần tham số thì kh cần arrow Function */}
                <input type="text" id="foodInput" onKeyDown={handleSubmitInput} />
                <button onClick={handleAddFood}>Add food</button>
            </ul>
        </>
    )
}

export default MyComponent;