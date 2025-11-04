import logo from '../assets/logo3.webp'
import './Form.css'
import { BrowserRouter , Routes, Route } from "react-router"
import { Login } from "./Pages/Login"
import {Reg} from "./Pages/Reg"
export const Form = ()=> {
    

    return (
        <div className="centeredDiv h-dvh">
            <img src={logo} alt="Logo"/>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Login />}/>
                    <Route path="/reg" element={<Reg />}/>
                </Routes>
            </BrowserRouter>

        </div>
    )
}