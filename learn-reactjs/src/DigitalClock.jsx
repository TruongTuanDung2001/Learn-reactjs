import react, {useState, useEffect} from 'react';
import './digitalClock.css';

function DigitalClock(){
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // sau 1s lấy thời gian lại
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => {
            clearInterval(intervalId);
        }
    }, []);

    //
    function formatTime(){
        let hours = time.getHours();
        let minutes = time.getMinutes();
        let seconds = time.getSeconds();
        const meridiem = hours >= 12 ? "PM" :"AM";

        hours =  hours % 12 || 12; // nếu hours chia hết cho 12 thì hours bằng 12, ngược lại bằng chính nó kh gán gì cả, hours từ 0 - 24

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
    }

    //
    function padZero(number){
        //vd: 07:56:04 thì 07 và 04 là sử lý thêm số 0 trước giá trị thời gian < 10
        return (number < 10 ? "0" : "") + number;
    }

    //
    return (
        <div className="clock-container">
            <div className="clock">
                <span>{formatTime()}</span>
            </div>
        </div>
    )
}

export default DigitalClock;