import React, {useState} from 'react';

function ToDoList(){
    const [task, setTask] = useState(["Study react js", "Play Bida mai la", "Da Banh"]);
    const [newTask, setNewTask] = useState("");

    //
    function handleInputChange(event){
        setNewTask(event.target.value);
    }

    //
    function addTask(){
        setTask(t => [...task, newTask]);
    }

    //
    function deleteTask(){

    }

    //
    function moveTaskUp(index){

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
                {task.map((t, i) => 
                    <li key={i}>{t}</li>
                )}
            </ol>
        </div>
    )
}

export default ToDoList;