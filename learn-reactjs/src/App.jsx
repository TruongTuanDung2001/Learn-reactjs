import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Button from "./button/Button.jsx";
import Student from "./Student.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";
import MyComponent from "./MyComponent.jsx";
import Counter from "./Counter.jsx";
import ColorPicker from "./ColorPicker.jsx";
import MyComponent2 from "./MyComponent2.jsx";
import MyComponent3 from "./MyComponent3.jsx";

import "./index.css";
import "./button.css";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  // Truyền props qua list
  const fruits = [
    { id: 1, name: "apple", calories: 95 },
    { id: 2, name: "orange", calories: 45 },
    { id: 3, name: "banana", calories: 105 },
    { id: 4, name: "coconut", calories: 187 },
    { id: 5, name: "pineapple", calories: 20 },
  ];

  const vegetables = [
    { id: 6, name: "potatoes", calories: 110 },
    { id: 7, name: "celery", calories: 15 },
    { id: 8, name: "carrots", calories: 25 },
    { id: 9, name: "corn", calories: 63 },
    { id: 10, name: "broccoli", calories: 50 },
  ];

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
      {/* <Header /> */}
      {/* <Button />
      <Food />
      <Card />
      <Card />
      <Card />
      <Card /> */}

      {/* useEffect */}
        <MyComponent3 />

      {/* Props */}
      <Student name="truong tuan dung" age={25} isStudent={true} />

      <UserGreeting isLoggedIn={true} username="GunD" />
      <UserGreeting />

      <hr />
      <div>This Count: {count}</div>
      <Button myFunc={handleClick} />

      <hr />
      <ColorPicker />

      <hr />
      <MyComponent />

      <hr />
      <MyComponent2 />

      <hr />
      <Counter />

      <hr />
      {/* && có nghĩa là 2 bên là có bên nào false thì sẽ là false
      true - false => false || false - true => false || true - true => true || false - false => false
      - Giờ mình tưởng tượng cái về phải <List /> là true vì nó là 1 component đúng, thì chỉ cần về trái điều kiện là true thì kết quả là true, nếu bên trái là false thì bên phải là false
        vd: 
        console.log(true && "Hello");  // Hello

        console.log(false && "Hello"); // false

        console.log(10 && "Hello");    // Hello

        console.log(0 && "Hello");     // 0

        ==> {isLoggedIn && <h1>Welcome User!</h1>}
      */}
      {fruits.length > 0 && <List items={fruits} category="Fruits" />}
      {fruits.length > 0 ? (
        <List items={vegetables} category="Vegetable" />
      ) : null}

      {/* <List items={fruits} category="Fruits" /> */}
      {/* <List items={vegetables} category="Vegetables" /> */}

      {/* <Footer /> */}
    </>
  );
}

export default App;
