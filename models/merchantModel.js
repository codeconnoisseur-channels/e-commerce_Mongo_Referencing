const mongoose = require("mongoose");

const merchantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true,
    },
    businessName: {
      type: String,
      required: true,
      unique: true,
    },
    productIds: [
      {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "products",
      },
    ],
  },
  { timestamps: true }
);

const merchantModel = mongoose.model("merchants", merchantSchema);

module.exports = merchantModel;
