const merchantModel = require("../models/merchantModel");

exports.createMerchant = async (req, res) => {
  try {
    const { name, businessName, gender, email } = req.body;
    const emailExists = await merchantModel.findOne({
      email: email.toLowerCase(),
    });
    const businessNameExists = await merchantModel.findOne({
      businessName: businessName.toLowerCase(),
    });

    if (emailExists) {
      return res.status(400).json({
        message: `${email} already registered`,
      });
    }

    if (businessNameExists) {
      return res.status(400).json({
        message: `${email} already registered`,
      });
    }

    //Create an instance of a merchant
    const merchant = new merchantModel({
      name,
      businessName: businessName.toLowerCase(),
      email: email.toLowerCase(),
      gender,
    });
    //Save the created instance to the database
    await merchant.save();
    // Send a success response
    res.status(201).json({
      message: "Merchant created successfully",
      data: merchant,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getOneMerchant = async (req, res) => {
  try {
    const { id } = req.params;
    const merchant = await merchantModel.findById(id);

    if (!merchant) {
      return res.status(404).json({
        message: "Merchant does not exists",
      });
    }
    //Send a success response
    res.status(200).json({
      message: "Merchant found",
      data: merchant,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getAllMerchants = async (req, res) => {
  try {
    const merchant = await merchantModel.find().populate("productIds");
    //Send a success response
    res.status(200).json({
      message: `All merchants in the database found, the total is ${merchant.length}`,
      data: merchant,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.updateMerchants = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, businessName, gender, email } = req.body;
    const merchant = await merchantModel.findById(id);
    if (!merchant) {
      return res.status(404).json({
        message: "Merchant does not exist",
      });
    }

    const updateInfo = await merchantModel
      .findByIdAndUpdate(id)
      .populate("productIds");
    //Send a success response
    res.status(200).json({
      message: "Merchant updated successfully",
      data: updateInfo,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.deleteMerchants = async (req, res) => {
  try {
    const { id } = req.params;
    const merchant = await merchantModel.findById(id);
    if (!merchant) {
      return res.status(404).json({
        message: "Merchant not found",
      });
    }

    const deleteInfo = await merchantModel.findByIdAndDelete(id);
    //Send a success response
    res.status(200).json({
      message: "Merchant deleted successfully",
      data: deleteInfo,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
