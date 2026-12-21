import { createContext, useState } from "react";
import ComponentB from "./ComponentB.jsx";

export const UserContext = createContext();

function ComponentA(){
    const [user, setUser] = useState("Truong Tuan Dung");
    //
    return (
        <div className="box">
            <h1>Component A</h1>
            <span>{`Hello ${user}`}</span>

            <UserContext.Provider value={user}>
                <ComponentB user={user} />
            </UserContext.Provider>

        </div>
    )
}

export default ComponentA;