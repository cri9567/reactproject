import './App.css'
import { Routes, Route } from "react-router-dom";

import BoardLayout from "./components/BoardLayout";
import BoardList from "./pages/BoardList";
import BoardDetail from "./pages/BoardDetail";
import BoardWrite from "./pages/BoardWrite";
import NotFound from "./pages/NotFound";

const App = () => {

  return (
    <Routes>

      {/* 게시판 공통 레이아웃 */}
      <Route path="/board" element={<BoardLayout />}>

        {/* 게시글 목록 */}
        <Route path="list" element={<BoardList />} />

        {/* 게시글 상세보기 */}
        <Route path="detail/:id" element={<BoardDetail />} />

        {/* 글쓰기 */}
        <Route path="write" element={<BoardWrite />} />

      </Route>

      {/* 잘못된 URL */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;