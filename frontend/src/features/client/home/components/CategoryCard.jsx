import React, { useRef, useState, useEffect } from 'react'
import axios from "axios"
import "../style/categoryCard.scss"
import CategoryHeading from './CategoryHeading'

const CategoryCard = () => {

    const [product, setproduct] = useState([])

    useEffect(() => {

        async function getProduct() {
            const response = await axios.get("http://localhost:3000/api/operation/product/FetchAllProduct")

            setproduct(response.data.products)
        }

        getProduct()
    }, [])

    console.log(product)




    return (
        <div className='grid'>
            <CategoryHeading />

            <div className='productlist' >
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