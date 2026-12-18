import "../style/categorySection.scss"
import CategoryHeader from './CategoryHeader'
import CategoryCard from './CategoryCard'
import { categories } from '../constants/categories'
import { useEffect } from "react"
import { useHome } from "../hook/useHome"
import { useSelector } from "react-redux"

const CategorySection = () => {

    const productClient = useSelector((state) => state.homeProduct.productClient)
    console.log(productClient)

    const { handleFetchAllProduct } = useHome()

    useEffect(() => {
        async function fetchproduct() {
            const res = await handleFetchAllProduct()
        }

        fetchproduct()
    }, [])
    return (
        <div className='grid'>
            {categories.map((cat) => (
                <div key={cat.key}>
                    <CategoryHeader category={cat} />
                    <CategoryCard category={cat} />
                </div>
            ))}
        </div>
    )
}

export default CategorySection