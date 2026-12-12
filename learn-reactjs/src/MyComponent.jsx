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
            </div>
        </>
    )
}

export default MyComponent;