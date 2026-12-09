import { useSearchParams } from "react-router-dom";

const Product1 = () => {
    // 쿼리문자열 파마리터 받아오기
    //?code=a1&q=10    
    const [searchParams] = useSearchParams();
    const code = searchParams.get('code')
    
    return (<div>
        <h1>
            제품1 상세페이지 입니다.
        </h1>
        <p>삼품코드 : {code} </p>
        <p>수량 : {searchParams.get('q')}</p>
        <hr />
        <p>search : {location.search} </p>
    </div>)


}

export default Product1;