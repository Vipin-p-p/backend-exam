const orders = require('../models/orderModel');

// CREATE ORDER
exports.createOrderController = async (req, res) => {
    console.log("Inside create order controller");
    console.log(req.body);
    const { customerName, productName, quantity, price } = req.body;

    // Add order to database
    const newOrder = await orders.create({customerName,productName,quantity,price,totalAmount: quantity * price})
    res.status(201).json({ success: true,message: "Order created successfully",data: newOrder })
};


// GET ALL ORDERS
exports.getAllOrdersController = async (req, res) => {
    console.log("Inside get all orders controller");
    const allOrders = await orders.find();
    res.status(200).json({
        success: true,
        message: "Orders fetched successfully",
        data: allOrders
    });
};


// GET ORDER BY ID
exports.getOrderByIdController = async (req, res) => {
    console.log("Inside get order by ID controller");
    const { id } = req.params;
    const order = await orders.findById(id);
    if (order) {
        res.status(200).json({
            success: true,
            message: "Order fetched successfully",
            data: order
        });

    } else {
        res.status(404).json({
            success: false,
            message: "Order not found"
        })

    }
}


// UPDATE ORDER STATUS
exports.updateOrderStatusController = async (req, res) => {
    console.log("Inside update order status controller")
    const { id } = req.params;
    const { status } = req.body;
    const updatedOrder = await orders.findByIdAndUpdate(
        id,
        { status },
        { new: true, runValidators: true }
    )
    if (updatedOrder) {
        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data: updatedOrder
        });

    } else {

        res.status(404).json({success: false,message: "Order not found"})

    }
}


// DELETE ORDER
exports.deleteOrderController = async (req, res) => {
    console.log("Inside delete order controller");
    const { id } = req.params;
    const deletedOrder = await orders.findByIdAndDelete(id);
    if (deletedOrder) {
        res.status(200).json({success: true,message: "Order deleted successfully",data: deletedOrder})

    } else {
        res.status(404).json({success: false,message: "Order not found" })

    }
}


// ORDER AGGREGATION
exports.orderAggregationController = async (req, res) => {
    console.log("Inside order aggregation controller");
    const orderSummary = await orders.aggregate([
        {
            $group: {
                _id: "$status",
                totalOrders: { $sum: 1 },
                totalRevenue: { $sum: "$totalAmount" }
            }
        }
    ]);

    res.status(200).json({
        success: true,
        message: "Order summary fetched successfully",
        data: orderSummary
    })

}