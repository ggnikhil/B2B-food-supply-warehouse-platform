import React, { useEffect, useState } from 'react'
import "../style/productDetailPage.scss"
import { useParams } from 'react-router-dom'
import { useProduct } from '../hook/useProduct'
import { useSelector } from 'react-redux'

const ProductDetail = () => {
    const product = useSelector((state) => state.product.product)

    const { productId } = useParams()
    const { handleGetClientProductById } = useProduct()

    const [imgIndex, setImgIndex] = useState(0)
    const [qty, setQty] = useState(1)

    useEffect(() => {
        async function fetchProductDeatil() {
            await handleGetClientProductById(productId)
        }
        fetchProductDeatil()
        setImgIndex(0)
        setQty(1)
    }, [productId])

    if (!product) return null

    const { pricing, packaging, rating, media, classification, highlights } = product

    const images = media.image && media.image.length > 0 ? media.image : [media.thumbnail]
    const isVeg = classification.foodType === "veg"

    const unitLabel = ["packet", "piece", "dozen"].includes(packaging.baseUnit) ? "pc" : "kg"
    const unitQty = unitLabel === "pc" ? (packaging.packQuantity || 1) : packaging.netWeightKg
    const perUnit = unitQty ? Math.round(pricing.sellingPrice / unitQty) : null
    const discount = pricing.mrp > pricing.sellingPrice
        ? Math.round(((pricing.mrp - pricing.sellingPrice) / pricing.mrp) * 100)
        : 0

    function prevImage() {
        setImgIndex((i) => (i === 0 ? images.length - 1 : i - 1))
    }

    function nextImage() {
        setImgIndex((i) => (i === images.length - 1 ? 0 : i + 1))
    }

    return (
        <div className='pd-page'>
            <div className='pd-container'>
                <div className='pd-left'>
                    <div className='pd-imagebox'>
                        <button className='pd-nav left' onClick={prevImage}>&#8249;</button>
                        <img src={images[imgIndex]} alt={product.displayName} />
                        <button className='pd-nav right' onClick={nextImage}>&#8250;</button>
                    </div>

                    <div className='pd-thumbs'>
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className={`pd-thumb ${index === imgIndex ? 'active' : ''}`}
                                onClick={() => setImgIndex(index)}
                            >
                                <img src={img} alt={`${product.displayName} ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className='pd-right'>
                    <div className='pd-meta'>
                        <div className='pd-meta-left'>
                            <span className={`pd-veg ${isVeg ? '' : 'nonveg'}`}><i></i></span>
                            <span className='pd-buyers'>{rating.ratingCount}+ recent buyers</span>
                        </div>

                        <div className='pd-meta-right'>
                            <button className='pd-iconbtn'>&#9906;</button>
                            <button className='pd-iconbtn'>&#9825;</button>
                        </div>
                    </div>

                    <h1 className='pd-title'>{product.displayName}</h1>

                    <div className='pd-weightrating'>
                        <span className='pd-weight'>{packaging.packSize}</span>
                        <span className='pd-divider'></span>
                        <span className='pd-rating'>★ {rating.ratingValue}</span>
                        <span className='pd-ratingcount'>{rating.ratingCount} ratings</span>
                    </div>

                    <div className='pd-pricebox'>
                        <div>
                            <div className='pd-price'>
                                ₹{pricing.sellingPrice}
                                {discount > 0 && <span className='pd-mrp'>₹{pricing.mrp}</span>}
                                {discount > 0 && <span className='pd-off'>{discount}% OFF</span>}
                            </div>
                            {perUnit && <div className='pd-perkg'>₹{perUnit}/{unitLabel}</div>}
                        </div>

                        <div className='pd-qtywrap'>
                            <div className='pd-qty'>
                                <button onClick={() => setQty((q) => Math.max(1, q - 1))}>&minus;</button>
                                <span>{qty}</span>
                                <button onClick={() => setQty((q) => q + 1)}>+</button>
                            </div>
                            <button className='pd-addbtn'>ADD TO CART</button>
                        </div>
                    </div>

                    {product.description && (
                        <p className='pd-desc'>{product.description}</p>
                    )}

                    {highlights && highlights.length > 0 && (
                        <div className='pd-highlights'>
                            <h2>Highlights</h2>

                            <div className='pd-table'>
                                {highlights.map((h) => (
                                    <div className='pd-row' key={h.label}>
                                        <div className='pd-label'>{h.label}</div>
                                        <div className='pd-value'>{h.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductDetail