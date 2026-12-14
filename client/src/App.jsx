import { Routes, Route, Navigate } from "react-router-dom";

import TodoList from "../src/pages/to-doPage/TodoList"
import TodoDetail from "../src/pages/to-doPage/TodoDetail"
import Register from "../src/pages/auth/register"
import Login from "../src/pages/auth/login"
import VerifyEmail from "../src/pages/auth/verifyEmail"
import TodoLayout  from "../src/components/todolayout/layout"
import Profile from "../src/pages/auth/profile"

function App() {
    return (
        

            <Routes>
                <Route path="/" element={<Navigate to="/auth/login" />} />
                
                <Route path="/auth/register" element={<Register />} />
                <Route path="/auth/login" element={<Login />} />
                <Route path="/auth/verify-email" element={<VerifyEmail />} />
                
                <Route path="/list" element={<TodoLayout/>}>
                    <Route path="todos" element={<TodoList/>}/>
                    <Route path="todo/:id" element={<TodoDetail />} />
                </Route>
                <Route path="/profile" element={<Profile/>}/>

            </Routes>

    
    );
}

export default App;