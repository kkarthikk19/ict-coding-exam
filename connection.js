const mongoose = require("mongoose");
mongoose
  .connect("mongodb+srv://karthik:karthik@cluster0.b6rmazw.mongodb.net/?appName=Cluster0"
   
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
