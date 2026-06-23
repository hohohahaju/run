import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

export default function Product() {
    const [products, setProducts] = useState([]);
    
    // 1. Destructure the addToCart function from our custom context hook
    const { addToCart } = useCart(); 
    
    useEffect(() => {
        axios.get('https://dummyjson.com/products')
        .then((res) => {
            setProducts(res.data.products);
        })
        .catch((err) => console.log(err));
    }, []);

    // 2. Update the click handler to push items into Context + Local Storage
    const handleBuyNow = (product) => {
        addToCart(product);
        alert(`${product.title} has been added to your cart!`);
    };

    return (
        <div>
            <h3>Product List</h3>
            <table className='table table-striped'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>
                                <img 
                                    src={item.thumbnail} 
                                    alt={item.title} 
                                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} 
                                />
                            </td>
                            <td>{item.title}</td>
                            <td>${item.price}</td>
                            <td>
                                <button 
                                    className='btn btn-sm btn-primary' 
                                    type='button' 
                                    onClick={() => handleBuyNow(item)} 
                                >
                                    Add to Cart
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}