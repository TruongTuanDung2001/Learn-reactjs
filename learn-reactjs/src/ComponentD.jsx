import React, {useContext} from "react";
import { UserContext } from "./ComponentA";

function ComponentD(){
    const user = useContext(UserContext);
    //
    return (
        <div className="box">
            <h1>Component D</h1>
            <span>{`Bye ${user}`}</span>
        </div>
    )
}

export default ComponentD;