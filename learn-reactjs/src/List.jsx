
function List(){
    const fruits = [{id: 1, name: "apple", calories: 95}, 
                    {id: 2, name: "orange", calories: 45},
                    {id: 3, name: "banana", calories: 105},
                    {id: 4, name: "coconut", calories: 187},
                    {id: 5, name: "pineapple", calories: 20}];
    
    //sort
    fruits.sort((a, b) => a.name.localeCompare(b.name)); // xắp xếp mảng tăng dần theo name, localeCompare là so sánh chuỗi theo quy tắc ngôn ngữ || ALPHABETICAL
    fruits.sort((a, b) => b.name.localeCompare(a.name)); // xắp xếp giảm dần || REVERSE ALPHABETICAL

    fruits.sort((a, b) => a.calories - b.calories); // xắp xếp tăng dần theo số calories || NUMERIC
    fruits.sort((a, b) => b.calories - a.calories); // xắp xếp giảm dần theo số calories || REVERSE NUMERIC

    //filter: lọc danh sách theo calories thỏa điều kiện
    const lowCalFruits = fruits.filter(fruit => fruit.calories < 100); 
    const highCalFruits = fruits.filter(fruit => fruit.calories >= 100);

    //
    const listItems = fruits.map(fruit => <li key={fruit.id}>
            {fruit.name}: &nbsp; <b>{fruit.calories}</b>
        </li>);

    return ( 
        <>
            <ol>{listItems}</ol>
        </>

     )
}

export default List;