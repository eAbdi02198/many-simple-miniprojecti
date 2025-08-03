import React from 'react'
import './Modalbox.css'
export default function Modalbox({funck}) {
  return (
    <div className='modal-box-page'>
      <div className="modal-box-">
        <button onClick={funck}>بستن مودال</button>
      </div>
    </div>
  )
}
