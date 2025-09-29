import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ShoppingHome } from "./shopping-home";
import { ShoppingProducts } from "./shopping-products";
import { ShoppingDetails } from "./shopping-details";

export function ShoppingIndex()
{
  return(
    <div className="container-fluid">
        <BrowserRouter>
          <header className="p-4 border border-1 border-dark">
            <div className="text-center">
             <span className="fs-4 fw-b">Shopping</span>
             </div>
          </header>
        
        <section className="mt-4">
          <Routes>
            <Route path="/" element={<ShoppingHome/>}/>
            <Route path="products/:category" element={<ShoppingProducts/>}>
               <Route path="details/:id" element={<ShoppingDetails/>}/>
            </Route>
            
          </Routes>
        </section>
        </BrowserRouter>
    </div>
  );
}