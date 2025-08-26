import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductList from './ProductList'

function App() {
  const [categories, setCategories] = useState([])
  const [products, setproducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://fakestoreapi.in/api/products/category")
      const data = await res.json();
      setCategories(data.categories)

    }
    catch (err) {
      console.log("this is not working", err)
    }
  }
  useEffect(() => {
    fetchCategories()
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://fakestoreapi.in/api/products?limit=150")
      const data = await res.json()
      setproducts(data.products)
    }
    catch (err) {
      console.log("this is checking", err)
    }
  }
  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredProducts(products)
    } else {
      const filteredProducts = products.filter(product => product.category === selectedCategory)
      setFilteredProducts(filteredProducts)
    }
  }, [selectedCategory, products])

  const handleCategory = (category) => setSelectedCategory(category)


  return (
    <>
      <div className='categoryWrapper'>
        <button onClick={() => handleCategory("all")}>Show All</button>
        {
          categories.map((item, index) => <button key={item.id} onClick={() => handleCategory(item)}>{item}</button>)
        }
      </div>
      <div className='productWrapper'>
        {filteredProducts.map((product) => <ProductList key={product.id} product={product} />)}

      </div>


    </>
  )
}

export default App
