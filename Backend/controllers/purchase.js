const Razorpay = require('razorpay');
const Order = require('../models/order');
const User = require('../models/user');

exports.purchasePremium = async (req, res, next) => {
    try {
        const user = req.user;
        const rzp = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });
        const amount = 2500;

        rzp.orders.create({ amount, currency: "INR" }, async (err, order) => {
            if (err) {
                return res.status(500).json({ message: 'Razorpay order creation failed', error: err });
            }
            try {
                const newOrder = await Order.create({
                    orderid: order.id,
                    status: 'PENDING',
                    user: user._id
                });
                return res.status(201).json({ order, key_id: rzp.key_id });
            } catch (error) {
                return res.status(500).json({ message: 'Order creation failed', error });
            }
        });
    } catch (error) {
        console.log(error);
        res.status(403).json({ message: 'Something went wrong', error });
    }
};

exports.updateTransactionStatus = async (req, res, next) => {
    try {
        const { payment_id, order_id } = req.body;
        const order = await Order.findOne({ orderid: order_id });
        if (!order) {
            return res.status(404).json({ message: 'Order not found!' });
        }

        order.paymentid = payment_id;
        order.status = 'SUCCESSFUL';
        await order.save();

        const user = req.user;
        user.isPremiumUser = true;
        await user.save();

        return res.status(202).json({ success: true, message: 'Transaction Successful' });
    } catch (error) {
        console.log('Error in updateTransactionStatus:', error);
        res.status(500).json({ message: 'Transaction update failed', error });
    }
};

exports.markTransactionFailed = async (req, res, next) => {
    try {
        const { order_id } = req.body;

        // Find the order by order_id
        const order = await Order.findOne({ orderid: order_id });
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Update the order status to FAILED
        order.status = 'FAILED';
        await order.save();
        return res.status(200).json({ success: true, message: 'Order status updated to FAILED' });
    } catch (error) {
        console.error('Error in markTransactionFailed:', error);
        res.status(500).json({ message: 'Failed to update transaction status', error });
    }
};
