import React, { useRef } from 'react'
import "../style/categoryCard.scss"

const CategoryCard = () => {
    const listRef = useRef(null)

    const scroll = (direction) => {
        const list = listRef.current
        if (!list) return
        // 3 card ke barabar scroll (card 205px + gap 24px = 229px)
        list.scrollBy({ left: direction * 229 * 3, behavior: 'smooth' })
    }

    return (
        <div className='grid'>
            <div className='heading'>
                <div className='heading-left'>
                    <div className='heading-img'>
                        <img src="https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_axfghtaxfghtaxfg.png?updatedAt=1795496747675" alt="fresh" />
                    </div>

                    <div>
                        <h1>Fresh Dairy</h1>
                        <p>paneer, fresh cheese & curd</p>
                    </div>
                </div>

                <div className='heading-right'>
                    <button className='arrow' onClick={() => scroll(-1)}>&#8249;</button>
                    <button className='arrow' onClick={() => scroll(1)}>&#8250;</button>
                    <button className='seeall'>See all →</button>
                </div>
            </div>

            <div className='productlist' ref={listRef}>
                <div className='productcard'>
                    <div className='productimg'>
                        <span className='badge'>1200+ recent buyers</span>
                        <img src="https://assets.hyperpure.com/data/images/products/c1133a39d6333777dd2525fee65d6895.webp" alt="" />
                        <span className='veg'><i></i></span>
                        <button className='addbtn'>ADD <span>+</span></button>
                    </div>

                    <div className='productdetail'>
                        <div className='productname'>Fresh Paneer (Medium Fat), 1 Kg</div>

                        <div className='productwightandrating'>
                            <div className='weight'>1 kg</div>
                            <div className='rating'>★ 4.6 <span>(618)</span></div>
                            <div className='line'></div>
                        </div>

                        <div className='pracing'>
                            <div className='price'>₹324</div>
                            <div className='priceperkg'>₹324/kg</div>
                        </div>

                        <div className='bestrate'>₹320/kg Best rate</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CategoryCard