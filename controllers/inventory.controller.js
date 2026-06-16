const productModel = require("../models/inventory.model");


//CRUD
//get 
const getallProducts = (req, res) => {
    if(productModel.length === 0){
        return res.status(404).json({message :"No products found"})
    }
    res.json(productModel);
};

//post
const createProduct = (req, res) => {
    const { title, price, category } = req.body;

//validation
     if(!title || title.trim() === ""){
        return res.json({message: "Title is required"});
    }

     if(!price){
        return res.json({message: "Price is required"});
    }

     if(!category || category.trim() === ""){
        return res.json({message: "Category is required"});
    }

    const newProduct = {
        id:Date.now().toString(),
        title,
        price,
        category
    }

productModel.push(newProduct);
  return res.status(201).json({message : "product added successful"})

};

//put
const updateProduct = (req, res) => {
    const id = req.params.id;
    const {title, price, category} = req.body;

    const product = productModel.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

product.title = title || product.title;
product.price = price || product.price;
product.category = category || product.category;

 return res.status(200).json({ message: "Product updated successfully"  });
};

//delete
const deleteProduct = (req, res) => {
    const id = req.params.id;

    const product = productModel.findIndex(data => data.id === id);

    if (product === -1){
        return res.status(404).json({ message:"product not found"});
    }

   productModel.splice(product, 1);
   
   return res.status(200).json({ message: "product deleted successfully"});

};

 module.exports = { getallProducts,createProduct,updateProduct,deleteProduct};