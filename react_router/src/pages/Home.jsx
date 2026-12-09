import { Link } from "react-router-dom"

export default function Home() {
    return (<main> <h2>홈 페이지 입니다.</h2>
        <Link to="/product1?code=a1&q=20&a=1">제품1 정보</Link><br/>
        <Link to='/product2/sol1/detail/1000'>제품2 정보1</Link><br/>
        <Link to='/product2/sol2/detail/3000'>제품2 정보2</Link>
    </main>

    )

}
