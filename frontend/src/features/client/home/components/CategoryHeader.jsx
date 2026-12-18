import React from 'react'
import "../style/categoryHeader.scss"

const CategoryHeader = (categories) => {
    return (
        <div className='heading' key={categories.category.key}>
            <div className='heading-left'>
                <div className='heading-img'>
                    <img src={categories.category.image} alt={categories.category.title} />
                </div>

                <div>
                    <h1>{categories.category.title}</h1>
                    <p>{categories.category.subtitle}</p>
                </div>
            </div>

            <div className='heading-right'>
                <button className='arrow'>&#8249;</button>
                <button className='arrow'>&#8250;</button>
                <button className='seeall'>See all →</button>
            </div>
        </div>
    )
}

export default CategoryHeader