import './App.css'
import React from "react";
import { Card, CardContent, CardMedia, Typography, Button,Grid,Box, Link } from "@mui/material";
import dish from './assets/dish.png';
import cake from './assets/cake.png'
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { FaTruckDroplet } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { IoOptionsOutline } from "react-icons/io5";
import Modal from '@mui/material/Modal';
import { menuData } from "./menuData";
import Ordersystem from './Ordersystem';
import { Navigate } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const menuItems = [
  { name: "Pizza", price: "$10", image: "https://i.pinimg.com/736x/95/9d/07/959d075f1d43263e53f1bbff0dee4baf.jpg" },
  { name: "Burger", price: "$8", image: "https://i.pinimg.com/736x/07/03/9b/07039b6d92d1fedad474f289de8de2aa.jpg" },
  { name: "Pasta", price: "$12", image: "https://i.pinimg.com/736x/f1/cf/4e/f1cf4eca27e0fa3dc35e1e0efde3c2ce.jpg" },
  { name: "Salad", price: "$7", image: "https://i.pinimg.com/1200x/93/10/14/931014d8e72841cf1cef6b2942e68322.jpg" },
  { name: "Sushi", price: "$15", image: "https://i.pinimg.com/736x/57/a3/e5/57a3e582d88ebdff3741a43bb7e1a298.jpg" },
  { name: "Dessert", price: "$6", image: "https://i.pinimg.com/736x/8f/92/26/8f9226d5ca52922519e4ee6aa96d3a59.jpg" },
];


function App() {

const navigate = useNavigate();
    const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  return (
    <>
  
     <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "40px",
          color: "white",
        }}
      >


        {/* Card */}
        <Card
          sx={{
            position: "relative",
            width: "1200px", // adjust width here
            height: "500px", // adjust height here
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
            marginTop: "150px",
            marginBottom:"60px"
          }}
        >
            

          {/* Background Image */}
          <CardMedia
            component="img"
            image="https://i.pinimg.com/736x/55/bf/dc/55bfdca345c876c85b3e9ee70993d054.jpg"
            alt="Wok Jiaozi"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.6)", // makes text readable
            }}
          />

          {/* Overlay Content */}
          <CardContent
            sx={{
              position: "absolute",
              bottom: 0,
              color: "white",
              padding: "20px",
              zIndex: 1,
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: "bold", marginTop: "-380px", fontSize: "110px", marginLeft: "330px" }}>
              Raandhal
            </Typography>

            <Typography sx={{ marginTop: 1, color: "#e0e0e0", marginLeft: "380px" }}>
              Where flavor meets comfort – welcome to your table!
            </Typography>

            <TextField style={{marginTop:"-250px",borderColor:"white"}}
      variant="outlined"
      placeholder="Search..."
      size="small"

      
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon style={{ color: "white" }} />
          </InputAdornment>
        ),
        style: { borderRadius: 30,color:"white" }, // rounded corners
        
      }}
      
    />
<div className='d-flex gap-4' style={{marginTop:"-270px",marginLeft:"1000px"}}>
  <FaTruckDroplet style={{fontSize:"25px"}} />
  <FaCartPlus style={{fontSize:"25px"}} />
  <IoOptionsOutline style={{fontSize:"25px"}} />
</div>
          </CardContent>
        </Card>

        <div>

               <Card
  sx={{
    width: "1200px",
    height: "500px",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
    marginTop: "30px",
    marginBottom: "50px",
    position: "relative",
    backgroundImage:
      "url('https://i.pinimg.com/736x/37/98/1f/37981f08b3b5b16200fbba1e419b6e13.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "row",
  }}
>
  {/* Left Column */}
  <Box
    sx={{
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      
      // Optional: you can place another image here

    }}
    
  >

      <img className='d-flex mt-5'
    src={dish}
    alt="Dish"
    style={{
      width: "100%",      // adjust size as needed
      borderRadius: "15px",
      objectFit: "cover",
      marginLeft:'400px'
    }}
  />

    <img
      src="https://i.pinimg.com/736x/37/98/1f/37981f08b3b5b16200fbba1e419b6e13.jpg"
      alt="Dish"
      style={{ width: "80%", borderRadius: "15px", objectFit: "cover" }}
    />
  </Box>

  {/* Right Column */}
  <Box
    sx={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "20px",
      color: "white",
      backgroundColor: "rgba(0,0,0,0.3)", // subtle overlay to make text readable
    }}
  >
    <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2,marginTop:"-10px",textAlign:"end" }}>
      Healthy pork stir-fry with rice noodles
    </Typography>
    <Typography sx={{ fontSize: "30px",textAlign:"end",fontWeight:"bold",marginRight:"30px" }}>
      $26
    </Typography>
    <Typography>
      Enjoy our Healthy Pork Stir-Fry, featuring tender, perfectly cooked slices of pork tossed with delicate
       rice noodles and fresh, vibrant broccolini. This dish is lightly seasoned to bring out the natural flavors
        while keeping it wholesome and nourishing. Each bite delivers a satisfying combination of textures and tastes,
         making it the perfect choice for anyone seeking a flavorful, nutritious, and fulfilling meal that balances
          indulgence with health-conscious ingredients.
    </Typography>

      <button style={{width:"30%",height:"50px",marginLeft:"60%"}} className='btn btn-success rounded rounded-5 mt-4'>Add to Cart</button>

  </Box>
</Card>

        </div>
<div>
    
  <Card
          
        sx={{
          position: "relative",
          padding: 3,
          backgroundImage: 'url("https://i.pinimg.com/1200x/39/02/cc/3902ccef8e39c7375f400d3ebeb90327.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: 3,
          color: "white",
          width:"1200px",
          marginBottom:"40px"
        }}
      >
        {/* Optional overlay to make text visible on image */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(0,0,0,0.4)", // semi-transparent overlay
            borderRadius: 3,
            zIndex: 1,
          }}
        />
         <Typography style={{marginLeft:"31%"}} variant="h3" sx={{ fontWeight: "bold" }}>
          OUR SPECIAL DISHES
        </Typography>
        <Typography style={{marginLeft:"39%",marginBottom:"40px"}} variant="subtitle1">
          Choose your favorite dishes
        </Typography>
  
        <Grid container spacing={10} sx={{ position: "relative", zIndex: 2 }}>
          {menuItems.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card className='rounded rounded-5 bg-secondary' style={{marginLeft:"90px"}} sx={{ maxWidth: 345, margin: "auto", textAlign: "center" }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={item.image}
                  alt={item.name}
                />
                <CardContent>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="subtitle1" color="text.secondary">
                    {item.price}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        
      </Card>
          <div>
           
      <button onClick={handleOpen} style={{marginTop:"40px",marginLeft:"40%",marginBottom:"60px"}} className='btn btn-success rounded rounded-3'>View Full Menu</button>
       <button onClick={()=> navigate('/order')} style={{marginTop :"-20px",marginLeft:"30px"}} className='btn btn-danger rounded rounded-3'>Add to Cart</button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 500,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            maxHeight: "80vh", // limit height to 80% of viewport
            overflowY: "auto", // allow vertical scrolling
            borderRadius: 2,
          }}>

           <Typography variant="h4" gutterBottom>
            Menu
          </Typography>

          {/* Map categories */}
          {menuData.map((category, idx) => (
            <Box key={idx} sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {category.category}
              </Typography>

              {/* Map items */}
              {category.items.map((item, i) => (
                <Box
                  key={i}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderBottom: "1px solid #eee",
                    py: 0.5,
                  }}
                >
                  <Typography>{item.name}</Typography>
                  <Typography>${item.price}</Typography>
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Modal>
    </div>
      
</div>
          <Card
  sx={{
    width: "1200px",
    height: "500px",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
    marginTop: "10px",
    marginBottom: "60px",
    position: "relative",
    backgroundImage:
      "url('https://i.pinimg.com/736x/37/98/1f/37981f08b3b5b16200fbba1e419b6e13.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "row",
  }}
>
  {/* Left Column */}
  <Box
    sx={{
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      
      // Optional: you can place another image here

    }}
    
  >

      <img className='d-flex mt-5'
    src={cake}
    alt="Dish"
    style={{
      width: "100%",      // adjust size as needed
      borderRadius: "15px",
      objectFit: "cover",
      marginLeft:'400px'
    }}
  />

    <img
      src="https://i.pinimg.com/736x/37/98/1f/37981f08b3b5b16200fbba1e419b6e13.jpg"
      alt="Dish"
      style={{ width: "80%", borderRadius: "15px", objectFit: "cover" }}
    />
  </Box>

  {/* Right Column */}
  <Box
    sx={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "20px",
      color: "white",
      backgroundColor: "rgba(0,0,0,0.3)", // subtle overlay to make text readable
    }}
  >
    <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2,marginTop:"-10px",textAlign:"end" }}>
      You are Always Welcome
    </Typography>
   
    <Typography>
      We are passionate about serving delicious food crafted from the finest ingredients. 
      Our menu combines classic flavors with modern culinary techniques, creating dishes that delight
       every palate. Whether you’re here for a casual meal or a special occasion, we aim to provide a warm and inviting 
       atmosphere where every dining experience is memorable.
    </Typography>

  </Box>
</Card>



      </div>

      <Box
      sx={{
        bgcolor: "#333",
        color: "white",
        py: 4,
        px: 3,
        textAlign: "center",
      }}
    >
      <Typography variant="body1" gutterBottom>
        &copy; 2025 All Rights Reserved.
      </Typography>
      <Typography variant="body2" color="grey.400">
        Follow us on{" "}
        <Link href="#" color="inherit" underline="hover">
          Facebook
        </Link>
        ,{" "}
        <Link href="#" color="inherit" underline="hover">
          Instagram
        </Link>
        , and{" "}
        <Link href="#" color="inherit" underline="hover">
          Twitter
        </Link>
      </Typography>
    </Box>
    </>
  )
}

export default App
