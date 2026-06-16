const express = require ("express");
const app = express();


const authRoutes = require("./routes/auth.routes");
const inventoryRoutes = require("./routes/inventory.routes");

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", inventoryRoutes);

let port =  8081;

app.listen(port, () => {
    console.log(`server up and Running on ${port}`);
});