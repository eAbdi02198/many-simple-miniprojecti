import React from 'react'
import './MakeCard.css'
export default function MakeCard({id,name,image,price, stock,funck}) {
  return (
    <div className='makecard'>
      <img src={image} alt="" />
      <h1>{name}</h1>
      <p>{price}$</p>
      <button onClick={funck}>add</button>
    </div>
  )
}
