import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../style/productCard.scss'

const ProductCard = ({ item }) => {
    const navigate = useNavigate()
    const { pricing, packaging, rating, media, classification } = item
    const isVeg = classification.foodType === 'veg'
    const unitLabel = ['packet', 'piece', 'dozen'].includes(packaging.baseUnit) ? 'pc' : 'kg'
    const qty = unitLabel === 'pc' ? (packaging.packQuantity || 1) : packaging.netWeightKg
    const perUnit = qty ? (pricing.sellingPrice / qty).toFixed(2) : null

    return (
        <div className='productcard' onClick={() => navigate(`/product/${item.productId}`)}>
            <div className='productimg'>
                {item.prepTime && <span className='badge'>Prep time: {item.prepTime}</span>}
                <img src={media.thumbnail} alt={item.displayName} loading='lazy' />
                <span className={`veg ${isVeg ? '' : 'nonveg'}`}><i></i></span>
                <button className='addbtn' onClick={(e) => e.stopPropagation()}>
                    ADD <span>+</span>
                </button>
            </div>

            <div className='productdetail'>
                <div className='productname'>{item.displayName}</div>
                <div className='productwightandrating'>
                    <div className='weight'>{packaging.packSize}</div>
                    <div className='divider'></div>
                    <div className='rating'>
                        <span className='star'>★</span>
                        <b>{rating.ratingValue}</b>
                        <span className='count'>({rating.ratingCount})</span>
                    </div>
                    <div className='line'></div>
                </div>
                <div className='pracing'>
                    <div className='price'>₹{pricing.sellingPrice}</div>
                    {perUnit && <div className='priceperkg'>₹{perUnit}/{unitLabel}</div>}
                </div>
                {perUnit && pricing.mrp > pricing.sellingPrice && (
                    <div className='bestrate'>₹{(perUnit * 0.96).toFixed(2)}/{unitLabel} Best rate</div>
                )}
            </div>
        </div>
    )
}

export default ProductCard