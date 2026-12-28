import React, {useState, useEffect, useRef} from 'react';
import './StopWatch.css'

function StopWatch(){

    const [isRunning, setIsRunning] = useState(false); // trạng thái đồng hồ
    const [elapsedTime, setElapsedTime] = useState(0); // thời gian đồng hồ đã chạy
    const intervalIdRef = useRef(null); // để set lại useRef thôi
    const startTimeRef = useRef(0); // thời gian khi bấm start đã được lưu 
    
    //
    useEffect(() => {
        if(isRunning){ // true thì chạy
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current); // là cái Date.now() sẽ tăng lên còn cái startTimeRef.current là mình lưu lại khi click start nên là nó giữ nguyên.
                // nó lặp lại sau 10ms thì nó cứ Date nó cứ lớn dần và trừ đi startTimeRef thôi
                // kết quả thì set lại cái elapsedTime;


            }, 10); // cứ mỗi 10ms thì chạy cập nhật lại setElapsedTime
        }

        return () =>{
            clearInterval(intervalIdRef.current);
        }

    }, [isRunning]); // theo dõi isRunning, nó chỉ cần thay đổi là chạy lại useEffect

    //
    function start(){
        setIsRunning(true);
        startTimeRef.current = Date.now() - elapsedTime; // thời điểm lưu thời gian khi mình start, cứ mình bấm lại thì nó sẽ lưu lại thời điểm bấm
    }

    // start 1: date.now = 0s + 8s = 8 => startTime = 0 ||  elapsedTime = 8;
    // start 2 = date.now = 28s => start = 28s - 8s = 20s || elapsedTime = 28s - 20s = 8s ;

    // khi bấm start lần đầu thì lưu giá trị thời gian mốc ban đầu, xong date.now cứ tăng lên => mình lấy nó trừ đi mốc ban đầu là ra thời gian đã chạy cập nhật 10ms 1 lần.
    // khi stop và start lại thì mốc thời gian start được cập nhật lại là số lớn hơn, xong mình ngưng bao nhiêu lâu mới bấm lại thì cũng lấy (Date.now()(thời gian lúc bấm lại) - elapsedTime (thời gian đã chạy lần 1) là 1 số nhỏ hơn Date.now()) xong set lại setElapsedTime(Date.now() - startTimeRef.current); cái Date.now() - đi cái Date.now() nhỏ hơn, cái chỗ nhỏ hơn đó là thời gian đã chạy v thôi

    //
    function stop(){
        setIsRunning(false);

    }

    //
    function reset(){
        setElapsedTime(0);
        setIsRunning(false);
    }

    //
    function formatTime(){
        // sử lý thời gian ra màn hình
        let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
        let seconds = Math.floor(elapsedTime / (1000) % 60);
        let milliseconds = Math.floor(elapsedTime % 1000 / 10);

        // xử lý chuỗi time có số 0 ở đầu
        hours = String(hours).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");
        milliseconds = String(milliseconds).padStart(2, "0");

        return `${hours}:${minutes}:${seconds}:${milliseconds}`;
    }

    //
    return (
        <div className="stopwatch">
            <div className="display">{formatTime()}</div>
            <div className="controls">
                <button onClick={start} className='start-button'>Start</button>
                <button onClick={stop} className='stop-button'>Stop</button>
                <button onClick={reset} className='reset-button'>Reset</button>
            </div>
        </div>
    )
}

export default StopWatch;