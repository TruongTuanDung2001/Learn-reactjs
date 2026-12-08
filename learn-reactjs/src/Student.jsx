
function Student({name, age, isStudent}){
    return (
        <>
            <h1>Thong tin student</h1>
            <p>Name: {name} </p>
            <p>Age: {age} </p>
            <p>Student: {isStudent ? "Yes" : "No"}</p>
        </>
    )
}

export default Student;