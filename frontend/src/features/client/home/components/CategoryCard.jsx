import React from 'react'
import "../style/categoryCard.scss"
import { useSelector } from 'react-redux'

const CategoryCard = ({ category }) => {
    const { productClient } = useSelector((state) => state.homeProduct)

    const products = productClient.filter(
        (p) => p.classification.category === category.key
    )

    return (
        <div className='productlist'>
            {products.map((item) => (
                <div className='productcard' key={item._id}>
                    <div className='productimg'>
                        <img src={item.media.thumbnail} alt={item.displayName} />
                        <button className='addbtn'>ADD <span>+</span></button>
                    </div>

                    <div className='productdetail'>
                        <div className='productname'>{item.displayName}</div>

                        <div className='productwightandrating'>
                            <div className='weight'>{item.packaging.packSize}</div>
                            <div className='rating'>
                                ★ {item.rating.ratingValue} <span>({item.rating.ratingCount})</span>
                            </div>
                        </div>

                        <div className='pracing'>
                            <div className='price'>₹{item.pricing.sellingPrice}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CategoryCard