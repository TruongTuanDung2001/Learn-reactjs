import PropTypes from 'prop-types';

// Cái trong ngoặc là gán giá trị default khi không truyền props vào á
function UserGreeting({isLoggedIn = true, username = "Truong Tuan Dung"}){
    // tách cái điều kiện ra, có sử đổi thì đổi cái điều kiện thôi
    const welcomeMessage = <h1>Welcome {username}</h1>
    const loginPrompt = <h1>Please log in continue.</h1>

    return (
        isLoggedIn ? welcomeMessage : loginPrompt
    )
}

// cái này kiểu như mình ràng buộc lại kiểu dữ liệu đầu vào của props á
UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
}

// gán giá trị mặc định khi không có truyền giá trị props
// cách này phiên bản mới kh sử dụng được rồi, muốn giá trị mặc định khi không truyền props thì gán trong dấu () ở function luôn
UserGreeting.defaultProps = {
    isLoggedIn: true,
    username: "Truong Tuan Dung",
}

export default UserGreeting;