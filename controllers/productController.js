const merchantModel = require("../models/merchantModel");
const productModel = require("../models/productModel");

exports.addProduct = async (req, res) => {
  try {
    const merchantId = req.params.id;
    const { productName, quantity, price, category, description } = req.body;

    const merchant = await merchantModel.findById(merchantId);
    if (!merchant) {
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
      merchantName: merchant.businessName,
    });

    merchant.productIds.push(product._id);
    //Save the changes to the database
    await product.save();
    await merchant.save();
    //Send a success message
    res.status(201).json({
      message: "Product added successfully",
      data: product,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getOneProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id);

    if (!product) {
      return res.status(400).json({
        message: "Product not found",
      });
    }
    //Send a success response
    res.status(200).json({
      message: "Product found",
      data: product,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await productModel.find();
    //Send a success response
    res.status(200).json({
      message: `All products in the database found, the total is ${products.length}`,
      data: products,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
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
        message: "Product does not exist",
      });
    }

    const updateInfo = await productModel.findByIdAndUpdate(id);
    //Send a success response
    res.status(200).json({
      message: "Product updated successfully",
      data: updateInfo,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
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
      message: err.message,
    });
  }
};
