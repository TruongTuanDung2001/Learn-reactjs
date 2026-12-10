// import styles from "./Button.module.css";

function Button({ myFunc }) {
    const handleClick = () => {
        myFunc();
        console.log("Clicked");
    };
    const handleClick2 = (name) => console.log(name, ": was clicked");
    
    //
    let count = 0;
    const checkClick = (name) => {
        if(count < 3){
            count++;
            console.log(`${name} was clicked ${count} time/s`);
        }else{
            console.log(`${name} was stopped !!!`);
        }
    }

    //
    let countChange = 0;
    const changeContent = (e) => {
        if(countChange === 0){
            e.target.textContent = "Dung dep trai da den day.";
            e.target.style.background = "red";
            countChange++;
        }else{
            e.target.textContent = "Dung dep trai da di chuyen roi.";
            e.target.style.background = "hsl(200, 100%, 50%)";
            countChange--;
        }
    }

  //Cách 3:
  const styles = {
    backgroundColor: "hsl(200, 100%, 50%)",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    margin: "10px",
  };
  return (
    // cai style la cai import vo
    // cai styles.button thi cai button la cai ten class .button ma da style trong css do
    // cái hay là chỗ này nè: nó sẽ tự tạo tên class cho button style nên sẽ không sợ trùng nếu cùng tên: vd: <button class="_button_lvngo_1">Click me</button>
    // <button className={styles.button}>Click me</button>

    // <button className="" style={styles} onClick={myFunc}>Click me</button>

    // Click event
    <>
        <button style={styles} onClick={handleClick}>Click me</button>
        {/* nếu truyền tham số thì phải "() => " để nó return mới được */}
        <button style={styles} onClick={() => handleClick2("truong tuan dung")}>Click me 2</button>
        <button style={styles} onClick={() => checkClick("truong tuan dung")}>Check clicked</button>
        <button style={styles} onClick={changeContent}>Change Content</button>
    </>
  );
  /**
     tại sao kh dùng tên button mà dùng button.module.css:
     C1: 
        import './Button.css';

        function Button() {
            return <button className="button">Click</button>;
        }

        Đặc điểm:
        - Class .button được sử dụng trên toàn ứng dụng.
        - Các component khác có thể vô tình sử dụng trùng tên class.
        - CSS có phạm vi global.

    C2:
        import styles from './Button.module.css';

        function Button() {
            return <button className={styles.button}>Click</button>;
        }

        Đặc điểm:
        - Class được tự động tạo tên riêng khi build.
        - Hạn chế xung đột CSS giữa các component.
        - Có thể sử dụng cùng tên .button trong nhiều file CSS Module khác nhau.

        Tên file	            Cách sử dụng
        Button.css	            className="button"
        Button.module.css	    className={styles.button}
    */

  /**
     Cách thêm nhiều className:
     - 1 cái bao bự bao nhiều cái nhỏ vào
     <button className={`${styles.button} ${styles.primary} ${styles.rounded}`}>
        Click me
    </button>

    - Dùng điều kiện:

    function Button({ type }) {
        return (
            <button className={`${styles.button} ${type === 'primary' ? styles.primary : styles.danger}`}>
                Click me
            </button>
        );
    }
    theo điều kiện type: 
    <Button type="primary" />
    <Button type="danger" />

    - Dùng join(' ');

    function Button({ type, rounded }) {
    const classNames = [
        styles.button,
        type === 'primary' ? styles.primary : styles.danger,
        rounded ? styles.rounded : ''
    ].join(' ');

    return <button className={classNames}>Click me</button>;
}

*/
}

export default Button;
