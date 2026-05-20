'use client'

import axios from 'axios'
import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import ProductCard from '@/components/ProductCard'

export default function ShopPage() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    const { data } = await axios.get('http://localhost:5000/api/products')
    setProducts(data)
  }

  return (
    <div>
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-10">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}