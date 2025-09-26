const Expense = require('../models/expense');
const User = require('../models/user');

exports.postExpense = async (req, res, next) => {
    try {
        const user = req.user;
        const { amount, desc, category } = req.body;
        const totalExpense = Number(user.totalExpenses) + Number(amount);

        const newExpense = await Expense.create({
            amount,
            desc,
            category,
            user: user._id
        });

        user.totalExpenses = totalExpense;
        await user.save();

        res.status(201).json(newExpense);
    } catch (error) {
        res.status(403).json({ message: 'request failed with status code 403' });
        console.log(error);
    }
};

exports.getExpense = async (req, res, next) => {
    try {
        const user = req.user;
        const expenses = await Expense.find({ user: user._id });
        res.status(200).json(expenses);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Failed to fetch expenses' });
    }
};

exports.deleteExpense = async (req, res, next) => {
    try {
        const expenseId = req.params.id;
        const expense = await Expense.findById(expenseId);

        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        const user = await User.findById(expense.user);
        const amountToDeduct = expense.amount;

        await Expense.deleteOne({ _id: expenseId });

        if (user) {
            user.totalExpenses = Math.max(0, user.totalExpenses - amountToDeduct);
            await user.save();
        }

        console.log('Expense Deleted!');
        res.status(200).json({ message: 'Expense deleted successfully!' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Failed to delete expense' });
    }
};

exports.getUser = async (req, res, next) => {
    try {
        const user = req.user;
        return res.status(200).json({ premiumStatus: user.isPremiumUser });
    } catch (error) {
        console.log(error);
    }
};

exports.getItems = async (req, res, next) => {
    let { page, size } = req.query;

    try {
        page = parseInt(page) || 1;
        size = parseInt(size) || 10;
        const limit = size;
        const skip = (page - 1) * limit;

        const [items, totalItems] = await Promise.all([
            Expense.find({ user: req.user._id }).skip(skip).limit(limit),
            Expense.countDocuments({ user: req.user._id })
        ]);

        return res.json({
            totalItems,
            items,
            totalPages: Math.ceil(totalItems / limit),
            currentPage: page,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

