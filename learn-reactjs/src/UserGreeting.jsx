
function UserGreeting({isLoggedIn, username}){
    return (
        isLoggedIn ? <h1>Welcome {username}</h1> : <h1>Please log in continue.</h1>
    )
}

export default UserGreeting;