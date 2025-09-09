const {
  addProduct,
  getAllProducts,
  getOneProduct,
  updateProducts,
  deleteProducts,
} = require("../controllers/productController");

const router = require("express").Router();

router.post("/product/:id", addProduct);
router.get("/product", getAllProducts);
router.get("/product/:id", getOneProduct);
router.patch("/product/:id", updateProducts);
router.delete("/product/:id", deleteProducts);

module.exports = router;
