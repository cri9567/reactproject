import Header from "./compo/Header";
import { Link, Route, Routes } from "react-router-dom";
import Main from "./mem/Main";
import Members from "./mem/Members";
import MemberOne from "./mem/MemberOne";

const App1 = () => {
    const members = [
        { id: 1, name: '홍스캇', age: 25 },
        { id: 2, name: '김제임스', age: 30 },
        { id: 3, name: '이포드', age: 28 }
    ];

    return (
        <div>
            <Header /> <hr />
            <Routes>
                <Route path="/" element={<Main />} />
                <Route path="/members" element={<Members members={members} />} />
                <Route path="/members/:id" element={<MemberOne members={members} />} />
            </Routes>

        </div>
    )
}

export default App1;