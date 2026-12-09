import { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {

    // 사용자 정보
    // 이름
    // 나이
    const user = useContext(UserContext);
    
    return(<div><h1>사용자 정보</h1>
    <p>이름: {user.name} </p>
    <p>나이: {user.age}  </p> </div>)

}

export default Profile;
