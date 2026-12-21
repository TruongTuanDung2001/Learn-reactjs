import { useState } from "react";
import ComponentB from "./ComponentB.jsx";

function ComponentA(){
    const [user, setUser] = useState("Truong Tuan Dung");
    //
    return (
        <div className="box">
            <h1>Component A</h1>
            <span>{`Hello ${user}`}</span>
            <ComponentB user={user} />
        </div>
    )
}

export default ComponentA;