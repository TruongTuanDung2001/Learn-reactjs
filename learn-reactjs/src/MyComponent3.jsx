import { useState, useEffect } from "react";

function MyComponent3() {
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
  function addCount() {
    setCount((c) => c + 1);
  }

  //
  function removeCount() {
    setCount((c) => c - 1);
  }

  //
  function changeColor() {
    setColor((c) => (c === "green" ? "red" : "green"));
  }

  // ** clear
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  function handleResize() {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }

  useEffect(() => {
    addEventListener("resize", handleResize);
    console.log("run resize");

    // cái này là "CLEARUP" để remove lại để tránh tình trạng qua trang khác thì component bên này bị unmount thì nó sẽ tự ngắt luôn đỡ tốn tài nguyên ...

    // nói chung là nó sử dụng useEffect nên ngắt sự kiện như bên dưới, cho 3 trường hợp của dependcies luôn
    // => dữ liệu thay đổi nè => chạy useEffect => khi mà dữ liệu thay đổi nữa => ngắt useEffect / gọi clearup để ngắt cái useEffect cũ => chạy cái useEffect mới => nếu kh cần chạy lại thì effect tiếp tục hoạt động bình thường.
    // nó chung như là thay đổi xong là ngắt, để mình kiểm soát dễ thôi

    /*
        - Khi Effect cần chạy lại, React sẽ gọi Cleanup của Effect trước đó.
        - Sau đó React mới chạy Effect mới.
        - Nếu Effect không cần chạy lại thì nó tiếp tục hoạt động bình thường.
\
        Dependencies	Cách hoạt động
        Không có []	Render lại → Cleanup cũ → chạy Effect mới
        []	Mount → chạy Effect → đợi đến khi unmount mới Cleanup
        [count]	Count thay đổi → Cleanup cũ → chạy Effect mới
    */
   
    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("remove resize");
    };
  }, []);
  //
  return (
    <>
      <p style={{ color: color }}>Count: {count}</p>
      <button onClick={addCount}>Add count</button>
      <button onClick={removeCount}>Remove count</button>
      <button onClick={changeColor}>Change Color</button>

      <hr />
      <p>Window Width: {width}</p>
      <p>Window Height: {height}</p>
    </>
  );
}

export default MyComponent3;
