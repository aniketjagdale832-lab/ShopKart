import React from 'react'
import { Link } from 'react-router-dom'
import {useForm} from 'react-hook-form'


const Register = () => {

    const {register,handleSubmit,getValues, formState:{errors}} = useForm();

    const formSumbit=()=>{
        console.log("Form Submit");
        

    }
    return (
        <>
            <div className='row justify-content-center'>
                <div className="col-lg-3">
                    <div className="card border-0 shadow mt-5 p-3">
                        <div className="card-header text-center">
                            <img src="/image/shopKart-logo.png" alt="" height={"75px"} />
                            <h3 className='fw-bold'>Create Your Account</h3>
                            <p>register to start shoppinh with shopkart</p>
                        </div>
                        <form onSubmit={handleSubmit(formSumbit)}>
                            <div className="mb-3">
                                <label htmlFor="" className='fw-bold'>Full Name</label>
                                <input type="text" className="form-control"  placeholder='Enter your full name'
                                {...register("fullname",{
                                    required:'this full name is required',
                                    
                                })} />
                                <p style={{color:"red"}}>{errors.fullname && errors.fullname.message}</p>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="" className='fw-bold'> Username</label>
                                <input type="text" className="form-control"  placeholder='Enter your username'
                                {...register("username",{
                                    required:'this username is required',
                                    // minLength:{
                                    //     value:4,
                                    //     message:'Min 4 character are required'
                                    // },
                                    pattern:{
                                        value:/[a-z0-9_]{5,15}/,
                                        message:"Username must be 5-15 characters (lowercase, numbers and underscore only)"
                                    },
                                    // maxLength:{
                                    //     value:10,
                                    //     message:'Mix 10 character are required'
                                    // }
                                })} />
                                <p style={{color:"red"}}>{errors.username && errors.username.message}</p>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="" className='fw-bold'>Email</label>
                                <input type="text" className="form-control"  placeholder='Enter your email'
                                {...register("email",{
                                    required:'this email is required',
                                    pattern:{
                                        value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                        message:' proper email address is required'
                                    }
                                })} />
                                <p style={{color:"red"}}>{errors.email && errors.email.message}</p>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="" className='fw-bold'>Password</label>
                                <input type="text" className="form-control"  placeholder='create a password' 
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
                                <label htmlFor="" className='fw-bold'>Confirm Password</label>
                                <input type="text" className="form-control"  placeholder='Confirm your password' {...register('cpassword',{
                                    required:'Confirm password is required',
                                    validate:(value)=>
                                        value === getValues("password") ||
                                        "Password does not match"

                                    
                                })}/>
                                 <p style={{color:"red"}}>{errors.cpassword && errors.cpassword.message}</p>

                            </div>

                            <div className="mb-3">
                               <button className="btn w-100 fw-bold" style={{background:"#01A795", color:"white"}}>Register</button>
                               <p className='text-center'>Already have an account? <Link to="/login" className='text-decoration-none fw-bold' style={{color:"#01A795"}}>login</Link></p>
                                
                            </div>

                            
                        </form>
                    </div>

                </div>

            </div>

        </>
    )
}

export default Register