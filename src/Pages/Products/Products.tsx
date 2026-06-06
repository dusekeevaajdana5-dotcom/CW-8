import {Grid} from "@mui/material";
import {useEffect, useState} from "react";
import type {ProductList, ProductsWithId} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import ProductItem from "../../Components/ProductItem/ProductItem.tsx";



const Products = () => {
    const [products, setProducts] = useState<ProductsWithId[]>([]);

    useEffect(() => {
      const fetchProducts = async() => {
          const { data } = await axiosApi<ProductList>("/products.json");
          if (!data) return;
          const productList : ProductsWithId [] = Object.keys(data).map(key => {
              return {
                  id: key,
                  title: data[key].title,
                  description: data[key].description,
                  posterUrl: data[key].posterUrl,
                  price: data[key].price,
                  type: data[key].type,
              }
          });
          setProducts(productList);
      };

      void fetchProducts();

    },[]);

    return (
        <Grid container spacing={2}>
            {products.map(p => (
                <Grid size={3} key={p.id}>
                 <ProductItem product={p}></ProductItem>
                </Grid>
            ))}
        </Grid>
    );
};

export default Products;