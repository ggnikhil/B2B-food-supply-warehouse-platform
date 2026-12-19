import "../style/categorySection.scss"
import CategoryHeader from './CategoryHeader'
import CategoryCard from './CategoryCard'
import { categories } from '../constants/categories'
import { useEffect, useRef } from "react"
import { useHome } from "../hook/useHome"

const CategorySection = () => {
    const listRefs = useRef({})

    const { handleFetchAllProduct } = useHome()

    useEffect(() => {
        async function fetchproduct() {
            await handleFetchAllProduct()
        }

        fetchproduct()
    }, [])

    function handleScroll(key, direction) {
        const list = listRefs.current[key]
        if (!list) return
        list.scrollBy({ left: direction * 206 * 3, behavior: 'smooth' })
    }

    return (
        <div className='grid'>
            {categories.map((cat) => (
                <div key={cat.key}>
                    <CategoryHeader
                        category={cat}
                        onPrev={() => handleScroll(cat.key, -1)}
                        onNext={() => handleScroll(cat.key, 1)}
                    />
                    <CategoryCard
                        category={cat}
                        listRef={(el) => (listRefs.current[cat.key] = el)}
                    />
                </div>
            ))}
        </div>
    )
}

export default CategorySection