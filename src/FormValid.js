import React, { useState } from 'react'
import './FormValid.css'
export default function FormValid() {
    let [name,setName]=useState("")
    let[email,setEmail]=useState("")
    let[pass,setPass]=useState("")
    let [valid,setValid]=useState(false)
    let [hassubmit,setHassubmit]=useState(false)
    const submithandler=(e)=>{
        e.preventDefault()
        setHassubmit(true)
        if(name.length>3 && pass.length>4 && email.includes("@gmail.com")){
            setValid(true)
        }
        setTimeout(() => {
            setValid(false)
        }, 3000);
    }
  return (
    <div>
        {hassubmit && valid && <div className='alert'>ثبت نام موفقییت امیز بود</div>}
        <div className="login-page">
      <form className="login-form" onSubmit={submithandler}>
        <h2>فرم لاگین</h2>

        <input type="text" placeholder="نام" value={name}  onChange={(e)=>{setName(e.target.value)}}/>
        {hassubmit && name.length<3 && <span>تعداد کاراکتر ناکافی</span>}
        <input type="email" placeholder="ایمیل" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
        {hassubmit && !email.includes("@gmail.com")&& <span>ایمیل نامعتبر</span>}
        <input type="password" placeholder="رمز عبور" value={pass} onChange={(e)=>{setPass(e.target.value)}}/>
{hassubmit && pass.length<4 && <span>تعداد کاراکتر ناکافی</span>}
        <button type="submit" >ثبت</button>
      </form>
    </div>
    </div>
  )
}
