import axios from "axios";
import {useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export function ShoppingDetails()
{
    const[product,setProduct]=useState({id:0,title:0,price:0,description:null,category:0,image:0,rating:{rate:0,count:0}});
    let params=useParams();
    useEffect(()=>{
      axios.get(`https://fakestoreapi.com/products/${params.id}`).then(
        response=>{setProduct(response.data)}
      )
    },[params.id]);
    return(
        <div>
            <h2>{params.id} Details</h2>
            <dl>
                <img src={product.image} width="200" height="200"></img>
                <dt>Title</dt>
                <dd>{product.title}</dd>
                <dt>Price</dt>
                <dd>{product.price}</dd>
                <dt>Description</dt>
                <dd>{product.description}</dd>
            </dl>
             
        </div>
    );
}