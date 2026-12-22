import react, { useState, useEffect, useRef } from "react";

function MyComponent4() {
    // tại sao lại gán là null, thì tại vì ban đầu khi chưa render thì thẻ input chưa có nên gán là null, sau khi render ra thẻ input rồi thì nó sẽ gán thẻ input vào.
  const inputRef = useRef(null);
  const inputRef2 = useRef(null);
  const inputRef3 =  useRef(null);

    const renderCount = useRef(0);
    const [count, setCount] = useState(0);
    console.log(renderCount.current);
    
    renderCount.current++;

  //
  function handleClick() {
    // current là để sử dụng các chức năng của thằng ref.
    inputRef.current.focus();
    inputRef.current.style.background = "yellow";
    inputRef2.current.style.background = "";
    inputRef3.current.style.background = "";

  }

  function handleClick2(){
    inputRef2.current.focus();
    inputRef2.current.style.background = "green";
    inputRef.current.style.background = "";
    inputRef3.current.style.background = "";
  }

  function handleClick3(){
    inputRef3.current.focus();
    inputRef3.current.style.background = "brown";
    inputRef.current.style.background = "";
    inputRef2.current.style.background = "";
  }

  useEffect(() => {
    // render ra 2 lần
    console.log("COMPONENT RENDER");
    console.log(inputRef);
    console.log(inputRef.current);
  });

  //
  return (
    <div>
        {/* đối tượng ref của thằng input ở dưới là thằng inputRef là giờ nó chính là thẻ input */}
      <input type="text" ref={inputRef} />
      <button onClick={handleClick}>Click me 1</button> <br />

      <input type="text" ref={inputRef2} />
      <button onClick={handleClick2}>Click me 2</button> <br />
      
      <input type="text" ref={inputRef3} />
      <button onClick={handleClick3}>Click me 3</button> <br />

      {/* set count */}
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(c => c + 1)}>Increase Count</button>
      <h1>Render count use useRef = {renderCount.current}</h1>
    </div>
  );
}

export default MyComponent4;
