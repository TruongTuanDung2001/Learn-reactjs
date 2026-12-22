import react, { useState, useEffect, useRef } from "react";

function MyComponent4() {
  const inputRef = useRef(null);
  //
  function handleClick() {
    // current là để sử dụng các chức năng của thằng ref.
    inputRef.current.focus();
    inputRef.current.style.background = "yellow";
    console.log(inputRef);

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
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}

export default MyComponent4;
