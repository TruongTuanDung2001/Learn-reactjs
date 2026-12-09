import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Button from "./button/Button.jsx";
import Student from "./Student.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";

import "./index.css";
import "./button.css";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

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

      {/* Props */}
      <Student name="truong tuan dung" age={25} isStudent={true} />

      <UserGreeting isLoggedIn={true} username="GunD"/>
      <UserGreeting  />

      <hr />
      <div>This Count: {count}</div>
      <Button myFunc={handleClick} />

      <hr />
      <List />

      {/* <Footer /> */}
    </>
  );
}

export default App;
