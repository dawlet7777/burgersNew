import React from 'react'
import { useBurgerStore } from '../store/useBurgerStore'
import '../index.css'
export const CardKorzina = () => {
    const { burgers, removeFromBurger,plusCount,minusCount } = useBurgerStore()
    return (
        <>
            <div className='card-korzina'>
                {
                    burgers.map((item) => (
                        <div className='korzina-item' key={item.id}>
                            <button onClick={() => removeFromBurger(item.id)} className='korzina-close'>X</button>
                            <img src={item.img} alt="" />
                            <div className='korzina-item-info'>
                                <p>{item.desc}</p>
                                <p>{item.weight} г</p>
                                <p>{item.price} руб</p>
                            </div>
                            <div className='korzina-item-count'>
                                <button onClick={() => plusCount(item.id)} className='korzina-btn'>+</button>
                                <p className='korzina-count'>{item.count}</p>
                                <button onClick={() => minusCount(item.id)} className='korzina-btn'>-</button>
                            </div>
                        </div>
                    ))
                }
            </div>

        </>

    )
}