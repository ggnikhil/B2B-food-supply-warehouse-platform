import React from 'react'
import "../style/productDetailPage.scss"

const IMG = "https://image.aapkabazar.co/product/17624/1782458934495.png?type=png"

const highlights = [
    { label: "Variety", value: "Hybrid coriander" },
    { label: "Leaf Color", value: "Light to dark green" },
    { label: "Roots", value: "Washed, without mud" },
    { label: "Leaf Quality", value: "No dry, rotten, or black leaves" },
    { label: "Return Policy", value: "Non-returnable" },
]

const ProductDetail = () => {
    return (
        <div className='pd-page'>
            <div className='pd-container'>
                <div className='pd-left'>
                    <div className='pd-imagebox'>
                        <button className='pd-nav left'>&#8249;</button>
                        <img src={IMG} alt="Coriander Leaves" />
                        <button className='pd-nav right'>&#8250;</button>
                    </div>

                    <div className='pd-thumbs'>
                        <div className='pd-thumb active'><img src={IMG} alt="thumb 1" /></div>
                        <div className='pd-thumb'><img src={IMG} alt="thumb 2" /></div>
                    </div>
                </div>

                <div className='pd-right'>
                    <div className='pd-meta'>
                        <div className='pd-meta-left'>
                            <span className='pd-veg'><i></i></span>
                            <span className='pd-buyers'>3550+ recent buyers</span>
                        </div>

                        <div className='pd-meta-right'>
                            <button className='pd-iconbtn'>&#9906;</button>
                            <button className='pd-iconbtn'>&#9825;</button>
                        </div>
                    </div>

                    <h1 className='pd-title'>Coriander Leaves (Dhaniya/Kothimbir), 300 gm</h1>

                    <div className='pd-weightrating'>
                        <span className='pd-weight'>0.30 kg</span>
                        <span className='pd-divider'></span>
                        <span className='pd-rating'>★ 4.6</span>
                        <span className='pd-ratingcount'>793 ratings</span>
                    </div>

                    <div className='pd-pricebox'>
                        <div>
                            <div className='pd-price'>₹21</div>
                            <div className='pd-perkg'>₹70/kg</div>
                        </div>

                        <div className='pd-qtywrap'>
                            <div className='pd-qty'>
                                <button>&minus;</button>
                                <span>2</span>
                                <button>+</button>
                            </div>
                            <div className='pd-minqty'>Min. Qty 2</div>
                        </div>
                    </div>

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
                </div>
            </div>
        </div>
    )
}

export default ProductDetail