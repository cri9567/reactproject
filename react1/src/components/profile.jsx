// profile 컴포넌트를 생성
// 이름, 나이, 직업을 출력
// App 컴포넌트에서 사용
// 이름과 나이는 변수로 선언

import './profile.css'

export default function Profile(){
    let name = 'kim';
    let age = 25;
    
    return(<>
        <h3>자기소개서</h3>
        <hr />
        <p><span className="blue">이름</span> : {name} </p>
        <p><span className="blue">나이</span> : {age} </p>
        <p><span className="blue">직업</span> : 학생</p>
    </>);
}