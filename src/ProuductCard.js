import React from 'react'
import './ProuductCard.css'
import { useState } from 'react';
import Headermakeupshop from './Headermakeupshop';
import MakeCard from './MakeCard';
export default function ProuductCard() {
    const [cosmetics, setCosmetics] = useState([
        {
          id: 1,
          name: "رژ لب",
          price: 250000,
          stock: 12,
          image: "/images/makeup-shop/رژلب.jpg", // مسیر عکس خودت رو می‌ذاری
        },
        {
          id: 2,
          name: "سایه چشم",
          price: 450000,
          stock: 8,
          image: "/images/makeup-shop/سایه.jpg",
        },
        {
          id: 3,
          name: "خط چشم",
          price: 180000,
          stock: 15,
          image: "/images/makeup-shop/خط-چشم-پیپا.webp",
        },
        {
          id: 4,
          name: "ریمل",
          price: 300000,
          stock: 10,
          image: "/images/makeup-shop/ریمل.jpg",
        },
        {
          id: 5,
          name: "کرم پودر",
          price: 550000,
          stock: 5,
          image: "/images/makeup-shop/کرم پودر.jpg",
        },
        {
          id: 6,
          name: "رژگونه",
          price: 200000,
          stock: 7,
          image: "/images/makeup-shop/رزکونه.jpg",
        },
        {
          id: 7,
          name: "ادکلن",
          price: 1200000,
          stock: 3,
          image: "/images/makeup-shop/ادکلن-زنانه-پسر-کش.jpg1_.webp",
        },
      ]);
      let [buyprouducts,setBuyprouducts]=useState([])
      const addtobuy=(idd)=>{
        const item=cosmetics.find(item=>{return item.id===idd})
        if(item && item.stock>0){
           setBuyprouducts([...buyprouducts,item])
        }
      }
      const emptybuyprouducts=()=>{
        setBuyprouducts([])
      }
  return (
    <div>
      <Headermakeupshop></Headermakeupshop>
      <div className="container">
       <div className="row">
       {cosmetics.map( cosmetic=>{
        return <MakeCard {...cosmetic} key={cosmetic.id} funck={()=>{addtobuy(cosmetic.id)}}></MakeCard>
       })}
       </div>
      </div>
      <div className="container">
        <h1>سبدخرید شما</h1>
        <div className="row">
            {buyprouducts.map(buyprouduct=>{return <div className='buy-card'>
                <img src={buyprouduct.image} alt="" />
                <h2>{buyprouduct.name}</h2>
            </div>})}
        </div>
     
      </div>
      <button onClick={emptybuyprouducts}>خالی کردن سبد خرید</button>
    </div>
  )
}
