import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const Product = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(response => response.json())
            .then(data => setProducts(data))
    })
    return (
        <>
            <div className='d-flex flex-wrap justify-content-center m-5'>
                {
                    products.map((p) => (



                        <div className="card m-5 p-3" style={{ width: "200px" }}>
                            <img src={p.image} alt="" height={220} />
                            <p>{p.title}</p>
                            <div className="body">
                                <p>{p.price}</p>
                                <p>{p.category}</p>

                            </div>

                        </div>



                        // <div >

                        //     <img src={p.image} alt="" />
                        //     <p>{p.title}</p>
                        //     <p>{p.price}</p>
                        //     <p>{p.category}</p>
                        // </div>
                    ))
                }
            </div>

        </>
    )
}

export default Product