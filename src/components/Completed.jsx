import undoImg from "../assets/undo.png"
import { useState } from "react"

const Completed = ({ data, isDark }) => {
    const BaseUrl = "https://68902cbd944bf437b594f2d9.mockapi.io/todo/todos"
    const filteredData = data.filter((res) => res.isCompleted === true)
    const [loader, setLoader] = useState(false)

    const removeFromCompleted = (id) => {
        setLoader(true)

        fetch(`${BaseUrl}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ isCompleted: false })
        })

        setLoader(false)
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
            <div className={loader ? "loader_box" : "hide_loader"}>
                <div className="loader"></div>
            </div>
        </div>
    )
}

export default Completed