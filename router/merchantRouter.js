const {
  createMerchant,
  getOneMerchant,
  getAllMerchants,
  updateMerchants,
  deleteMerchants,
} = require("../controllers/merchantController");

const router = require("express").Router();

router.post("/merchant", createMerchant);
router.get("/merchant/:id", getOneMerchant);
router.get("/merchant", getAllMerchants);
router.patch("/merchant/:id", updateMerchants);
router.delete("/merchant/:id", deleteMerchants);
module.exports = router;
