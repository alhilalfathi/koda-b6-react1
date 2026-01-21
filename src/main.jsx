import { createRoot } from "react-dom/client";
import "./assets/css/style.css"

const el = document.getElementById("root")
const root = createRoot(el)

const H1 = function () {
    return (
        <h1>Hello World</h1>
    )
}

root.render(<H1 />)