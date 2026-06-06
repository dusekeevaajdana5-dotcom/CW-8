import {AppBar, Button, Container, Toolbar as InnerBar, Typography} from "@mui/material";
import { Link } from "react-router-dom";


const Toolbar = () => {
    return (
            <AppBar position="static">
                <Container maxWidth="lg">
                   <InnerBar disableGutters>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            Global products
                        </Typography>
                       <Button
                           color="inherit"
                           component={Link}
                           to="/"
                       >
                           Products
                       </Button>
                       <Button
                           color="inherit"
                           component={Link}
                           to="/new-product"
                       >
                           Add new products
                       </Button>
                   </InnerBar>
                </Container>
            </AppBar>
    );
};

export default Toolbar;