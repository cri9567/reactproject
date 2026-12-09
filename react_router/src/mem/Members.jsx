import { Link } from 'react-router-dom'

const Members = ({ members }) => {

    //배열.map(()=>{return })
    //배열.map(()=>()))

    return (<main>
        <h3>회원 목록</h3>
        <ul>
            {members.map((member) => (
                <li key={member.id}>
                    <Link to={`/members/${member.id}`} >
                        {member.name}({member.age}세)
                    </Link>
                </li>


            ))}

        </ul>

    </main>)
}
export default Members;