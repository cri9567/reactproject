const FormSubmit = () => {
    // SPA이기 때문에 form에서 전송버튼을 누르면
    // action으로 이동하는 게 아니라
    // 이벤트 객체를 받아 preventDefault(); 처리하고
    // back-end에 백그라운드 비동기 통신으로 전송

    const handlerSubmit = () =>{
        e.preventDefault(); // 액션 페이지로 이동하는 거 막고
        alert('폼에 입력한 데이터 꺼내와서 비동기 통신 요청')
        // 서버에 데이터 전송(axois)
        // 결과 받아와서 현재 화면 업데이트 
    }

    return (
        <form onSubmit={handlerSubmit}>
            <input type="text" name="name" />
            <button type="submit">제출</button>
        </form>



    );


}

export default FormSubmit;