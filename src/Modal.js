import React, { useState } from 'react'
import Modalbox from './Modalbox'
import './Modal.css'

export default function Modal() {
    let[showmodal,setSHowmodal]=useState(false)
    const showmodali=()=>{
        setSHowmodal(true)
    }
    const hidemodal=()=>{
        setSHowmodal(false)
    }
  return (
    <div className='modal-page'>
      <button onClick={showmodali} className='btm'>باز کردن مودال</button>
      {showmodal && <Modalbox funck={hidemodal}></Modalbox>}
    </div>
  )
}
