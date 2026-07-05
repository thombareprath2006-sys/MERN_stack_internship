const router = require("express").Router();
const productcontroller = require("../controllers/productController");
const { validateProduct } = require("../middleware/validateProduct");
const { protect } = require("../middleware/auth");

router.post("/", protect, validateProduct, productcontroller.createProduct);
router.get("/", productcontroller.getAllProducts);
router.get("/:id", productcontroller.getProductById);
router.put("/:id", validateProduct, productcontroller.updateProduct);
router.delete("/:id", productcontroller.deleteProduct);
module.exports = router;
