import React, {useState} from "react";

function MyComponent(){
    const [name, setName] = useState("GunD");
    const [age, setAge] = useState(0);
    const [haveMonney, setHaveMoney] = useState(false);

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
    return (
        <>
            <h1>Information user:</h1>

            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>

            <p>Age: {age}</p>
            <button onClick={incrementAge}>Set Age</button>

            <p>Have monney: {haveMonney ? "Yes" : "No"}</p>
            <button onClick={toggleHaveMoney}>Check Money Now .</button>

            <div className="input">
                <input type="text" value={name} onChange={handleNameChange} />
                <p>Name: {name}</p>
            </div>
        </>
    )
}

export default MyComponent;