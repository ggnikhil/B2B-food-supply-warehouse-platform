import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useCategory } from '../hook/useCategory'
import ProductCard from '../components/ProductCard'
import '../style/categoryPage.scss'

const CategoryPage = () => {
  const { category } = useParams()
  const { categoryProduct, loading, error } = useSelector((state) => state.clientCategory)
  const { handleGetClientcategoryProduct } = useCategory()
  const products = categoryProduct?.products

  useEffect(() => {
    handleGetClientcategoryProduct(category)
  }, [category])

  const title = category.toLowerCase().split('_')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ')

  let content
  if (loading) content = <p>Loading...</p>
  else if (error) content = <p>{error}</p>
  else if (!products?.length) content = <p>Is category me abhi products nahi hain.</p>
  else content = (
    <div className='productgrid'>
      {products.map((item) => <ProductCard key={item._id} item={item} />)}
    </div>
  )

  return (
    <div className='category-page'>
      <h1 className='category-title'>{title}</h1>
      {content}
    </div>
  )
}

export default CategoryPage