import React, {useState} from 'react';

import "./todolist.css";

//
function ToDoList(){
    const [tasks, setTasks] = useState(["Study react js", "Play Bida mai la", "Da Banh"]);
    const [newTask, setNewTask] = useState("");

    //
    function handleInputChange(event){
        setNewTask(event.target.value);
    }

    //
    function addTask(){
        setTasks(t => [...t, newTask]);
        setNewTask("");
    }

    //
    function deleteTask(index){
        const updateTasks = tasks.filter((_, i) => i !== index);

        setTasks(updateTasks);
    }

    //
    function moveTaskUp(index){
        if(index > 0){
            const updateTasks = [...tasks];
            
            [updateTasks[index], updateTasks[index - 1]] = 
            [updateTasks[index - 1], updateTasks[index]];

            // ["1", "2", "3", ...];
            // vd: cho index = 1 => ["2", "1"] = ["1", "2"]; index bắt đầu từ vị trí 0;

            setTasks(updateTasks);
        }
    }

    //
    function moveTaskDown(index){
        // vd: tasks = ["1", "2", "3"] => tasks.length = 3;
        // index từ 0 - 1 - 2 => index < tasks.length - 1;
        // if: index + 1 < tasks.length hoặc if: index < tasks.length - 1
        // Phần tử cuối thì không cho đi xuống

        // điều kiện 1: index + 1 < tasks.length
        // vd: click phần tử cuối => index = 2 thì theo điều kiện bên dưới 2 + 1 = 3;
        // mà tasks.length = 3 nên là 3 = 3 chứ có < hơn 3 đâu. => kh chạy phần tử cuối
        
        // điều kiện 2: if: index < tasks.length - 1
        // index phần tử cuối mảng là 2 còn tasks.length là 3
        // nhưng mình lấy tasks.lenght - 1 => 3 - 1 = 2;
        // 2 = 2 chứ đâu có 2 < 2 đâu nên là không chạy phần tử cuối

        
        if((index + 1) < tasks.length){
            const updateTasks = [...tasks];

            [updateTasks[index], updateTasks[index + 1]] = 
            [updateTasks[index + 1], updateTasks[index]];

            setTasks(updateTasks);
        }
    }

    //
    return (
        <div className='to-do-list'>
            <h1>To-Do-List</h1>

            <div>
                <input type="text" placeholder='Enter a task...' value={newTask} onChange={handleInputChange}/>
                
                <button className='add-button' onClick={addTask} >Add</button>
            </div>

            <ol>
                {tasks.map((t, i) => 
                    <li key={i}>
                        <span className='text'>{t}</span>

                        <button className="delete-button" onClick={() => deleteTask(i)}>Delete</button>
                        <button className="move-button" onClick={() => moveTaskUp(i)}>☝</button>
                        <button className="move-button" onClick={() => moveTaskDown(i)}>👇</button>
                    </li>
                )}
            </ol>
        </div>
    )
}

export default ToDoList;