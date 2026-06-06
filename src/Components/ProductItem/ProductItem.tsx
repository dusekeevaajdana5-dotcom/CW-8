import {Button, Card, CardActions, CardContent, CardMedia, Typography} from "@mui/material";
import type {Product} from "../../types.ts";
import {useNavigate} from "react-router-dom";

interface Props {
    product: Product;
    type: string;
}

const ProductItem = ({product, type}: Props) => {

    const navigate = useNavigate();

    return (
            <Card sx={{ height: "100%" }}>
                <Typography gutterBottom variant="h5" component="div">
                    {product.type}
                </Typography>
                <CardMedia
                    component="img"
                    alt="green iguana"
                    height="140"
                    image={product.posterUrl}
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {product.title}
                    </Typography>
                    <Typography variant="body2">
                        {product.description}
                    </Typography>
                    <Typography gutterBottom variant="h5" component="div">
                        {product.price}
                    </Typography>
                </CardContent>
                <CardActions>
                    <Button size="small" onClick={() =>{navigate(`/edit-product/${type}`)} }>Edit</Button>
                    <Button size="small">Delete</Button>
                </CardActions>
            </Card>
    );
};

export default ProductItem;