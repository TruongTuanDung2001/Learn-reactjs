import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Button from "./button/Button.jsx";
import Student from "./Student.jsx";

import './index.css';
import './button.css';


function App() {
  return(
    <>
      <Header />
      {/* <Button />
      <Food />
      <Card />
      <Card />
      <Card />
      <Card /> */}

      {/* Props */}
      <Student name="truong tuan dung" age={25} isStudent={false} />
      <Footer />
    </>
  )
}

export default App;
