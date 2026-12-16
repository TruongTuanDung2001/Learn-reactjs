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