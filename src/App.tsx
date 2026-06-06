import {Route, Routes } from "react-router-dom"
import './App.css'
import Products from "./Pages/Products/Products.tsx";
import AddNewProduct from "./Pages/AddNewProduct/AddNewProduct.tsx";
import EditProduct from "./Pages/EditProduct/EditProduct.tsx";
import OneProduct from "./Pages/OneProduct/OneProduct.tsx";
import Toolbar from "./Components/Toolbar/Toolbar.tsx";
import {Container} from "@mui/material";


const  App = () => {


  return (
    <>
          <Toolbar/>
      <Container maxWidth="lg" component="main" sx={{ marginTop: "25px"}}>
        <Routes>
          <Route path="/" element={<Products/>}/>
          <Route path="/new-product" element={<AddNewProduct/>}/>
          <Route path="/product/:type" element={<OneProduct/>}/>
          <Route path="/edit-product/:type" element={<EditProduct/>}/>
          <Route path={"*"} element={<h2>Page not found!</h2>}/>
        </Routes>
      </Container>
    </>
  )
}

export default App
