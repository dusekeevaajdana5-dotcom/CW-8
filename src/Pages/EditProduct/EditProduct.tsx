import {Typography} from "@mui/material";
import FormProduct from "../../Components/FormProduct/FormProduct.tsx";
import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import axiosApi from "axios";
import type { Product } from "../../types.ts";

const EditProduct = () => {

    const  {id} = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState<Product | null>(null);

    useEffect(() => {
        const fetchProduct = async () => {
            const {data} = await axiosApi<Product>(`/products/${id}.json`);
            setProduct(data);
        };
        void  fetchProduct();
    }, [id]);

    const editProduct = async (product: Product) => {
        void await axiosApi.put(`/products/${id}.json`, product);
        navigate('/');
    };


    return (
        <div>
            <Typography variant={"h4"} sx={{mb: 3}}>Edit Product</Typography>
            {product && <FormProduct onSubmit={editProduct} existingProduct={product} isEdit/>}
        </div>
    );
};

export default EditProduct;