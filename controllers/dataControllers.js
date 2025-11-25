const UserModel = require('../models/User');

const userDataController = async (req, res) => {
    const { username } = req.params;
    // Logic to fetch user data based on username
    // For example:
    const userData = await UserModel.findOne({ username }).select('-password'); // Exclude password field

    return res.status(200).json(userData);
};

module.exports = {
    userDataController
};