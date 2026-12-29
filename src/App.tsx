import { Routes ,Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage"
import { Order } from "./pages/Order"
import { CheckoutPage } from "./pages/CheckoutPage"

export default function App(){
  return (
    <>
  <Routes>
    <Route path="/" element={<HomePage />}/>
    <Route path="/checkout" element={<CheckoutPage />}/>
    <Route path="/orders" element={<Order />}/>

  </Routes>
    </>
  )
}