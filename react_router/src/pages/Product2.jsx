import { useParams } from "react-router-dom";

const Product2 = () => {
    //동적 URL로 전달 된 값 받기
    // /product2/:code/detail/:q
    const { code, q } = useParams();
    return (<div>
        <h1>
            제품2 상세페이지 입니다.
        </h1>
        <p>삼품코드 : {code} </p>
        <p>수량 :{q} </p>

    </div>)

}
export default Product2;