const UserList = () => {
    const members = [
        { id: 1, name: '홍길동', age: 25 },
        { id: 2, name: '김철수', age: 30 },
        { id: 3, name: '이영희', age: 27 },
        { id: 4, name: '박민수', age: 35 }
    ];
    // 특정 조건에 맞는 데이터만 출력 : filter(조건 함수)
    return (<div>
        <ul>
        {members.filter((member)=>{ return member.age >= 28})
        .map((member)=>{return <li key={member.id}>
                    {member.name} - {member.age}세</li>}
        )}
        </ul>
    </div>);
}
export default UserList;