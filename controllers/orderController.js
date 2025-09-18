// controllers/orderController.js
import orderModel from "../models/orderModel.js";

export const createOrderController = async (req, res) => {
  try {
    const { cart } = req.body;
    const order = new orderModel({
      products: cart,
      payment: { method: "COD", success: true }, // mark as COD
      buyer: req.user._id,
    });
    await order.save();
    res.status(201).json({ success: true, order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error creating COD order" });
  }
};

export const getAllOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find({})
      .populate("products", "-photo")   // populate product details (exclude heavy photo)
      .populate("buyer", "name");       // populate buyer name
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error fetching orders" });
  }
};

export const orderStatusController = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error updating order status" });
  }
};
