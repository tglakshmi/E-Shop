import axios from "axios";
import { useEffect, useState } from "react";
import { set } from "react-hook-form";
import { Link, Navigate, Outlet, useNavigate, useParams } from "react-router-dom";

export function ShoppingProducts()
{
    const[products,setProducts]=useState([{id:0,title:null,price:0,description:null,category:null,image:null,rating:{rate:0,count:0}}]);
    let params=useParams();
    let navigate=useNavigate();
    useEffect(()=>
      {
        axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
        .then(response=>{setProducts(response.data)})
      },[params.category]
    )
    function handlehomeclick()
    {
        navigate('/');
    }
    return(
        <div>
            <div className="row">
                <div className="col-4">
                    <h2>{params.category.toUpperCase()} Products</h2>
           
            <ol>
                {
                    products.map(product=><li key={product.id}>
                        <Link to={`details/${product.id}`}>{product.title}</Link></li>)
                }
            </ol>
             <Link to='/'>Back to Home</Link>
             <button onClick={handlehomeclick} className="mx-2 btn btn-primary bi bi-house-door">Home</button>
                </div>
            
            <div className="col-4">


<Outlet/>
            </div>
            </div>
        </div>
    );
}