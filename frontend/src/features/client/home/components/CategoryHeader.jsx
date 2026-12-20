import React from 'react'
import "../style/categoryHeader.scss"

const CategoryHeader = ({ category, onPrev, onNext }) => {

    function handleClick(data){
        console.log(category)
    }
    return (
        <div className='heading'>
            <div className='heading-left'>
                <div className='heading-img'>
                    <img src={category.image} alt={category.title} />
                </div>

                <div>
                    <h1>{category.title}</h1>
                    <p>{category.subtitle}</p>
                </div>
            </div>

            <div className='heading-right'>
                <button className='arrow' onClick={onPrev}>&#8249;</button>
                <button className='arrow' onClick={onNext}>&#8250;</button>
                <button onClick={(category)=>{handleClick(category)}} className='seeall'>See all →</button>
            </div>
        </div>
    )
}

export default CategoryHeader