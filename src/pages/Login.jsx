import React from 'react'
import {Link} from 'react-router-dom'
import {useForm} from 'react-hook-form'

const Login = () => {
    const {register,handleSubmit,formState:{errors}} = useForm();
  return (
    <>
    <div className='row justify-content-center'>
                <div className="col-lg-3">
                    <div className="card border-0 shadow mt-5 p-3">
                        <div className="card-header text-center">
                            <img src="/image/shopKart-logo.png" alt="" height={"75px"} />
                            <h3 className='fw-bold'>Welcome Back!</h3>
                            <p>login to continue shopping with shopkart</p>
                        </div>
                        <form  onSubmit={handleSubmit()}>
                           

                            <div className="mb-3 mt-3">
                                <label htmlFor="" className='fw-bold mb-2'> Username</label>
                                 <input type="text" className="form-control"  placeholder='Enter your username'
                                {...register("username",{
                                    required:'this username is required',
                                
                                    pattern:{
                                        value:/[a-z0-9_]{5,15}/,
                                        message:"Username must be 5-15 characters (lowercase, numbers and underscore only)"
                                    },
                                    
                                })} />
                                <p style={{color:"red"}}>{errors.username && errors.username.message}</p>
                            </div>

                            
                            <div className="mb-3">
                                <label htmlFor="" className='fw-bold mb-2'>PassWord</label>
                                <input type="text" className="form-control p-3"  placeholder='create a password' 
                                {...register('password',{
                                    required:'password is required',
                                    pattern:{
                                         value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,15}$/,
                                         message:"Must contain uppercase, lowercase, number, special character and minimum 8 to 15 characters"
                                    }
                                })}/>
                                 <p style={{color:"red"}}>{errors.password && errors.password.message}</p>
                            </div>

                            
                            <div className="mb-3">
                               <button className="btn  w-100 p-2 fw-bold" style={{background:"#01A795", color:"white",fontSize:"30px"}}>Login</button>

                               <p className='text-center mt-3'>Don't have an account ? 
                                  <Link to="/register" className='text-decoration-none fw-bold' style={{color:"#01A795"}}>
                                     Register
                                  </Link>
                                </p>
                                
                            </div>

                            
                        </form>
                    </div>

                </div>

            </div>
    </>
  )
}

export default Login