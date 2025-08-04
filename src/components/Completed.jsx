import undoImg from "../assets/undo.png"

const Completed = ({ data }) => {
    const BaseUrl = "https://68902cbd944bf437b594f2d9.mockapi.io/todo/todos"
    const filteredData = data.filter((res) => res.isCompleted === true)

    const removeFromCompleted = (id) => {
        fetch(`${BaseUrl}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ isCompleted: false })
        })
    }

    return (
        <div>
            <ul className="list">
                {
                    filteredData.map((response) => {
                        return (
                            <li className="list_item" key={response.id}>
                                <div className='list_completed'>
                                    <span className='list_title'>{response.title}</span>
                                    <img onClick={() => removeFromCompleted(response.id)} src={undoImg} alt="" className='delete_btn' />
                                </div>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}

export default Completed