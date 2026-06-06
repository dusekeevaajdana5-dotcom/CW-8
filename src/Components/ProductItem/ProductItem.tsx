import {Button, Card, CardActions, CardContent, CardMedia, Typography} from "@mui/material";
import type {Product} from "../../types.ts";

interface Props {
    product: Product;
}

const ProductItem = ({product}: Props) => {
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
                    <Button size="small">Edit</Button>
                    <Button size="small">Delete</Button>
                </CardActions>
            </Card>
    );
};

export default ProductItem;