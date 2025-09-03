import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [messages, setMessages] = useState(["hi", "nikita"])
  const inpuRef = useRef();
  const wsRef = useRef();

  useEffect(() => {
    const ws = new WebSocket("http://localhost:8080")
    ws.onmessage = (event) => {
      setMessages(m => [...m, event.data])
    
    }
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: "join",
        "payload": {
          "roomId": "red"
        }
      }))
    }

    return () => {
      ws.close()
    }

  },[])

  return (
    <>
      <div>
        {messages.map(message => <div>
          {message}
        </div>)}
      </div>

      <br /><br /><br />
      <input ref={inpuRef} type="text" placeholder='Message....' />
      <button onClick={() => {
        const message = inpuRef.current?.value;
        wsRef.current.send(
          JSON.stringify({
            type: "chat",
            payload: {
              message: message,
            },
          })
        );
      }}>send message</button>
    </>
  )
}

export default App
