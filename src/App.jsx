import React, { useEffect, useRef, useState } from 'react'
import addImg from "./assets/add.png"
import darkImg from "./assets/dark.png"
import lightImg from "./assets/light.png"
import All from './components/All'
import Completed from './components/Completed'

const App = () => {
  const BaseUrl = "https://68902cbd944bf437b594f2d9.mockapi.io/todo/todos"

  const [component, setComponent] = useState(true)
  const [data, setData] = useState([])
  const [isDark, setIsDark] = useState(false)
  const inputVal = useRef()

  useEffect(() => {
    const fetchTodos = async () => {
      const getTodo = await fetch(BaseUrl);
      const response = await getTodo.json()
      setData(response)
    }

    fetchTodos()
  }, [data])

  const createTodo = async (e) => {
    e.preventDefault()
    const inputTitle = inputVal.current.value.trim();

    const dataToSend = {
      title: inputTitle,
    }

    if (inputTitle) {
      await fetch(BaseUrl, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSend)
      })
    }

    inputVal.current.value = ""
  }

  return (
    <div className={`main ${isDark ? "dark_mode" : ""}`}>
      <div className='container'>
        <div className="mode_cont">
          <div className={`mode_box ${isDark ? "dark_modes" : ""}`} >
            <div className="modes" onClick={() => setIsDark(true)}>
              <p>dark</p>
              <img src={darkImg} alt="" />
            </div>
            <div className="modes" onClick={() => setIsDark(false)}>
              <p>light</p>
              <img src={lightImg} alt="" />
            </div>
          </div>
        </div>

        <form onSubmit={createTodo}>
          <input type="text" ref={inputVal} />
          <button>
            <img src={addImg} alt="" />
          </button>
        </form>

        <div className="components">
          <span onClick={() => setComponent(true)} className={component ? "styled_component_btn" : "unstyled_component_btn"}>All</span>
          <span onClick={() => setComponent(false)} className={!component ? "styled_component_btn" : "unstyled_component_btn"}>Completed</span>
        </div>

        <div className="contents">
          {component ? <All data={data} isDark={isDark} /> : <Completed data={data} isDark={isDark} />}
        </div>
      </div>
    </div>
  )
}

export default App