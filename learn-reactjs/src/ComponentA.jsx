import { createContext, useState } from "react";
import ComponentB from "./ComponentB.jsx";
import ComponentD from "./ComponentD.jsx";

// Nói chung là useContext là truyền dữ liệu mà không cần dùng props để truyền qua các component
// 1 thằng tạo created, thằng nào bao các thằng con cần sử dụng dữ liệu của nó
// 1 thằng sử dụng use, lấy dữ liệu từ thằng cha

/*
Hook	        Công dụng
useState	    Tạo và cập nhật state.
useContext	    Lấy dữ liệu từ Context để sử dụng.
createContext	Tạo Context để chia sẻ dữ liệu.
*/

// xuất ra cho các component con sử dụng
export const UserContext = createContext();

function ComponentA() {
  const [user, setUser] = useState("Truong Tuan Dung");
  //
  return (
    <div className="box">
      <h1>Component A</h1>
      <span>{`Hello ${user}`}</span>

{/* dữ liệu truyền là user nên là các component được bao trong UserContext.Provider điều sử dụng được biến user */}
{/* muốn sử dụng phải import cái useContet của react và cái UserContext export ở trên để sử dụng (xem ở component D) */}
      <UserContext.Provider value={user}>
        <ComponentD />
      </UserContext.Provider>
    </div>
  );
}

export default ComponentA;
