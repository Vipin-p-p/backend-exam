const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true
    },

    productName: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    totalAmount: {
        type: Number
    },

    status: {
        type: String,
        enum: ['Pending', 'Shipped', 'Delivered'],
        default: 'Pending'
    }

}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)