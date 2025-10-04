import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  let [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('isAuthenticated')== "true");
  let [userName, setUsername] = useState(localStorage.getItem("userName")||"");
  
  useEffect(()=>{
    localStorage.setItem('isAuthenticated', isAuthenticated);
    localStorage.setItem("userName", userName);
  },[isAuthenticated,userName]);

  let handleLogin = (userName)=>{
    setIsAuthenticated(true);//token de autorizacion
    setUsername(userName);
  };

  let handleLogout = ()=>{
    setIsAuthenticated(false);//token de autorizacion
    setUsername("");
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem("userName");
  }
  return(
    <>
      <Routes>
        <Route path="/login" element={ isAuthenticated ? <Navigate to="/dashboard"/> : <Login onLogin = {handleLogin} />}/>
        <Route path="/register" element={ isAuthenticated ? <Navigate to="/dashboard"/> : <Register/>}/>
        <Route path="/dashboard" element={ isAuthenticated ? <Dashboard user={userName} onLogout={handleLogout}/> : <Navigate to= "/login"/>}/>
        <Route path="*" element={ <Login onLogin = {handleLogin}/>}/>
      </Routes>
    </>
  )
}

export default App
