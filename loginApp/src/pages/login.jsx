import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login({onLogin}) {
    let {register, handleSubmit, formState:{errors}} = useForm()
    let navigate = useNavigate();
    let onSubmited = async(data)=>{
        console.log("Datos del formulario")
        console.log(data);
        try{
            let respuesta = await axios.post("http://localhost/loginApi/login",data);
            alert("Bienvenido "+respuesta.data.nombre);
            onLogin(respuesta.data.nombre);
            navigate("/dashboard")
            console.log("Respuesta del servidor");
            console.log(respuesta);
        }catch(error){
            console.log(error);
            alert("El usuario y/o password son incorrectos")
        }
    };
  return (
    <>
    <div className='container'>
        <div className='row justify-content-center'>
            <div className='col-sm-8'>
                <h1 className='text-center text-success my-5'>Formulario de ingreso</h1>
            </div>
            <div className='col-sm-8'>
                <form onSubmit={handleSubmit(onSubmited)} className='bg-success-subtle p-3 rounded'>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input type="email" {...register("correo",{required:true})} className="form-control text-success" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                        { errors.correo && <p className='text-danger'>Debes escribir un correo</p>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password"  {...register("contrasena",{required:true})}  className="form-control text-success" id="exampleInputPassword1"/>
                        { errors.contrasena && <p className='text-danger'>Debes escribir la contraseña correcta</p>}
                    </div>
                    <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                        <label className="form-check-label" >Check me out</label>
                    </div>
                    <button type="submit" className="btn btn-danger">Submit</button>
                </form>
            </div>
        </div>
    </div>
    </>
  )
}

