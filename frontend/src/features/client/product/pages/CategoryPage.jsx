import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useCategory } from '../hook/useCategory'
import { useSelector } from 'react-redux'

const CategoryPage = () => {
    const {category} = useParams()
    const product = useSelector((state) => state.clientCategory.categoryProduct.products)
    console.log(product)

    const {handleGetClientcategoryProduct} = useCategory()

    useEffect(()=>{
        async function fetchproduct(){
            const res = await handleGetClientcategoryProduct(category)
        }
        fetchproduct()
    },[])
    
  return (
    <div>
      CategoryPage.jsx
    </div>
  )
}

export default CategoryPage
