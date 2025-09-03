import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
function App() {
    const [count, setCount] = useState(0);
    function sendMessage() {
    }
    useEffect(() => {
        const ws = new WebSocket('ws://localhost:8080');
        ws.onmessage = (message) => {
            alert(message.data);
        };
    }, []);
    return (_jsxs(_Fragment, { children: [_jsx("input", { type: "text" }), _jsx("button", { onClick: sendMessage, children: "enter" })] }));
}
export default App;
//# sourceMappingURL=App.js.map