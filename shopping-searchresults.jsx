import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export function ShoppingSearchResults()
{
    const[params] =new useSearchParams();
    const[searchproduct,setSearchProduct]=useState([{id:0,title:null,price:0,description:null,category:null,image:null,rating:{rate:0,count:0}}]);
    useEffect(()=>
    {
        axios.get(`https://fakestoreapi.com/products/category/${params.get('searchstring')}`).
        then(response=>{
            setSearchProduct(response.data)
        })
    },[]);
    return(
        <div><h2>Search products for {params.get('searchstring')}</h2>
         <div className="d-flex overflow-auto flex-wrap">
            {
            searchproduct.map(product=>
             <div className="card m-2 p-2" key={product.id} style={{width:'200px'}}>
               <img src={product.image} className="card-img-top" height='120px' ></img>
               <div className="card-header" style={{height:'120px'}}>
                   {product.title}
               </div>
               <div>
                <dl className="card-body">
                    <dt>Price</dt>
                    <dd>{product.price}</dd>
                    <dt></dt>
                </dl>
                </div>
                 
            </div>
              )

           
    }
</div>
</div>
    );
}