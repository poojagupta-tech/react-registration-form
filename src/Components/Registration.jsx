import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function Registration() {
  const[formData, setformData] = useState(
    {
       name:'',
       password:"",
       email:"",  
       gender:"",
       confirmPassword:"",
       register:""

    }
    )
    const[showPassword, setshowPassword] = useState(false);

    function handleSubmit(e){
      e.preventDefault();
      console.log(formData)
      if(formData.name.trim() === ""){
          alert("please enter your name");
          return;
      }

          if(formData.email.trim() === ""){
          alert("please enter your email");
          return;
      }
      if(formData.password.trim() === ""){
          alert("please enter your password");
          return;
          
    }
    if(formData.confirmPassword.trim() === "" || formData.password !== formData.confirmPassword){
          alert("check your password");
          return;
          
    }
    if(formData.gender.trim() === ""){
      alert("select your gender");
      return;

    }
    alert("Registration Successful!");
    
  }
  function handleChange(e){
   const{name,value} = e.target;
   setformData((prev)=>({
    ...prev,[name]:value
   }))
  }
  return (
    <div className="h-screen w-full bg-zinc-300 items-center flex justify-center">
      <div className='min-h-160 w-full max-w-xl bg-white  rounded-2xl  shadow-xl p-5'>
        <div className='gap-2 flex flex-col'>
      <h1 className='text-4xl text-center'> Create Account </h1>
      <p className='text-center'>please fill in your details to register</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
  <label>Full Name</label>
  <input
    type="text"
    placeholder="Enter your full name"
    className="border border-gray-300 rounded-lg p-3 outline-none"
    onChange={handleChange} value= {formData.name} name="name"
  />
</div>
<br />
<div className='flex flex-col gap-2'>
  <label>Email Address</label>
  <input type="email" placeholder="Enter your email" className='border border-gray-300 rounded-lg p-3 outline-none'
  onChange={handleChange} value= {formData.email} name="email" />
</div>
<br />
<div className='flex flex-col gap-2 relative'>
  <label>Password</label>
  <input type={showPassword ? "text" : "password"} placeholder="Create a password" className='border border-gray-300 rounded-lg p-3 outline-none w-full pr-12' 
  onChange={handleChange} value= {formData.password} name="password"/>
  <button
  type="button"
  onClick={() => setshowPassword(!showPassword)}
  className="absolute right-3 top-10"
>
  {showPassword ? <EyeOff /> : <Eye />}
</button>
</div>
<br />  
<div className='flex flex-col gap-2 relative'>
  <label>Confirm Password </label>
  <input type="password" placeholder="Confirm your password" className='border border-gray-300 rounded-lg p-3 outline-none'
  onChange={handleChange} value= {formData.confirmPassword} name="confirmPassword"/> 
  <button type='button' onClick={()=> setshowPassword(!showPassword)} className='absolute right-3 top-10'>
    {showPassword ? <EyeOff /> : <Eye />}
    

  </button>
</div>
<br />
<div className="flex flex-col gap-3">
  <label>Gender</label>
  <div className="flex gap-5">
    <label>
      <input type="radio" name="gender" value="male" onChange={handleChange} checked={formData.gender === "male"} />
      Male
    </label>

    <label>
      <input type="radio" name="gender" value="female" onChange={handleChange} checked={formData.gender === "female"} />
      Female
    </label>

    <label>
      <input type="radio" name="gender" value="other" onChange={handleChange} checked={formData.gender === "other"} />
      Other
    </label>
  </div>
</div>
      
      <br />
      <button type="submit" className='h-10 w-90 bg-blue-500 rounded-xl'>Register Now</button> 
      </form>
    </div>  
    </div>

  )
}

export default Registration
