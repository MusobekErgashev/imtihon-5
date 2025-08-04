import React, { useEffect, useState } from 'react'
import editImg from "../assets/edit.png"
import deleteImg from "../assets/delete.png"

const All = ({ data, isDark }) => {
    const BaseUrl = "https://68902cbd944bf437b594f2d9.mockapi.io/todo/todos"

    const deleteTodo = (id) => {
        fetch(`${BaseUrl}/${id}`, {
            method: "DELETE",
        })
    }

    const editTodo = (id, currentTitle) => {
        const newTitle = prompt("Yangi nom kiriting:", currentTitle)

        if (newTitle && newTitle.trim() !== "") {
            fetch(`${BaseUrl}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title: newTitle })
            })
        }
    }

    const checkboxFumc = (id, isChecked) => {
        fetch(`${BaseUrl}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ isCompleted: isChecked })
        })
    }

    return (
        <div className='all_component'>
            <ul className="list">
                {
                    data.map((response) => {
                        return (
                            <li className="list_item" key={response.id}>
                                <div className='list_left'>
                                    <input onChange={(e) => checkboxFumc(response.id, e.target.checked)} type="checkbox" className='checkbox' checked={response.isCompleted}/>
                                    <span className={`list_title ${isDark ? "dark_mode" : ""}`}>{response.title}</span>
                                </div>

                                <div className="list_right">
                                    <img onClick={() => editTodo(response.id, response.title)} src={editImg} alt="" className='edit_btn' />
                                    <img onClick={() => deleteTodo(response.id)} src={deleteImg} alt="" className='delete_btn' />
                                </div>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}

export default All