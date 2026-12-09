
import { useContext } from "react";
import UserContext from "../context/UserContext";

const Header = () => {
    const user = useContext(UserContext);
    return(<div>
        <header>
            <h2>안녕하세요. {user.name}님</h2>
        </header>
    </div>)
}

export default Header;