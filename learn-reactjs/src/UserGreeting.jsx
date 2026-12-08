
function UserGreeting({isLoggedIn, username}){
    // tách cái điều kiện ra, có sử đổi thì đổi cái điều kiện thôi
    const welcomeMessage = <h1>Welcome {username}</h1>
    const loginPrompt = <h1>Please log in continue.</h1>

    return (
        isLoggedIn ? welcomeMessage : loginPrompt
    )
}

export default UserGreeting;