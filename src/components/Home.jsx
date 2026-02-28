import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Grid,
  Box
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3001/get")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const deleteBlog = (id) => {
    axios
      .delete(`http://localhost:3001/delete/${id}`)
      .then(() => {
        window.location.reload();
      })
      .catch((err) => console.log(err));
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Grid container spacing={3}>
        {Array.isArray(data) &&
          data.map((val) => (
            <Grid item xs={12} sm={6} md={4} key={val._id}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={val.img_url}
                  alt="blog"
                />
                <CardContent>
                  <Typography variant="caption" color="text.secondary">
                    Blog
                  </Typography>

                  <Typography variant="h6">
                    {val.title}
                  </Typography>
                </CardContent>

                <CardActions>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => deleteBlog(val._id)}
                  >
                    Delete
                  </Button>

                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => navigate("/add", { state: val })}
                  >
                    Update
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Box>
  );
};

export default Home;