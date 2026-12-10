
function List({items, category}){
    //sort
    // fruits.sort((a, b) => a.name.localeCompare(b.name)); // xắp xếp mảng tăng dần theo name, localeCompare là so sánh chuỗi theo quy tắc ngôn ngữ || ALPHABETICAL
    // fruits.sort((a, b) => b.name.localeCompare(a.name)); // xắp xếp giảm dần || REVERSE ALPHABETICAL

    // fruits.sort((a, b) => a.calories - b.calories); // xắp xếp tăng dần theo số calories || NUMERIC
    // fruits.sort((a, b) => b.calories - a.calories); // xắp xếp giảm dần theo số calories || REVERSE NUMERIC

    //filter: lọc danh sách theo calories thỏa điều kiện
    // const lowCalFruits = fruits.filter(fruit => fruit.calories < 100); 
    // const highCalFruits = fruits.filter(fruit => fruit.calories >= 100);

    //
    const listItems = items.map(fruit => <li key={fruit.id}>
            {fruit.name}: &nbsp; <b>{fruit.calories}</b>
        </li>);

    return ( 
        <>
            <h1>Category: {category}</h1>
            <ol>{listItems}</ol>
        </>

     )
}

export default List;