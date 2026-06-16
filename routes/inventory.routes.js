const express = require("express");
const router = express.Router();

const inventoryController = require("../controllers/inventory.controller");

router.get("/", inventoryController.getallProducts);
router.post("/", inventoryController.createProduct);
router.put("/:id", inventoryController.updateProduct);
router.delete("/:id", inventoryController.deleteProduct);

module.exports = router;