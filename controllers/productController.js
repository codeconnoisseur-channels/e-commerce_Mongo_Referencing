const merchantModel = require("../models/merchantModel");
const productModel = require("../models/productModel");

exports.addProduct = async (req, res) => {
  try {
    const { merchantId } = req.params;
    const { productName, quantity, price, category, description } = req.body;

    const checkMerchant = await merchantModel.findById(merchantId);
    if (!checkMerchant) {
      return res.status(404).json({
        message: "Merchant not found",
      });
    }

    const product = new productModel({
      productName,
      quantity,
      price,
      category,
      merchantId,
      description,
      merchantName: checkMerchant.businessName,
    });

    checkMerchant.productIds.push(product._id);
    //Save the changes to the database
    await product.save();
    await checkMerchant.save();
    //Send a success message
    return res.status(201).json({
      message: "Product added successfully",
      data: product,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error creating product",
      error: err.message,
    });
  }
};

exports.getOneProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id).populate("owner");

    if (!product) {
      return res.status(400).json({
        message: "Product not found",
      });
    }
    //Send a success response
    return res.status(200).json({
      message: "Product retrieved succesfully",
      data: product,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Error getting product",
      error: err.message,
    });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await productModel.find();
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    //Send a success response
    return res.status(200).json({
      message: `All products in the database found, the total products are: ${products.length}`,
      data: products,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error getting products",
      error: err.message,
    });
  }
};

exports.updateProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const { productName, quantity, price, category, description } = req.body;
    const product = await productModel.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const data = {
      productName,
      quantity,
      price,
      category,
      description,
    };
    const updateInfo = await productModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    //Send a success response
    res.status(200).json({
      message: "Product updated successfully",
      data: updateInfo,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error updating products",
      error: err.message,
    });
  }
};

exports.deleteProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const deleteInfo = await productModel.findByIdAndDelete(id);
    //Send a success response
    res.status(200).json({
      message: "Product deleted successfully",
      data: deleteInfo,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting products",
      error: err.message,
    });
  }
};
