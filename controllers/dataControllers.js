const UserModel = require('../models/User');

const userDataController = async (req, res) => {
    const { username } = req.params;
    // Logic to fetch user data based on username
    // For example:
    const userData = await UserModel.findOne({ username }).select('-password'); // Exclude password field

    return res.status(200).json(userData);
};

const postController = async (req,res) => {

}

const profileUpdate = async (req,res) => {
    const { imageUrl, username, fullname, email, bio, verify } = req.body;

    let updatedata = {};

    if(bio){
        updatedata.bio = bio;
    }
    if(imageUrl){
        updatedata.avatar = imageUrl;
    }
    if(fullname){
        updatedata.fullname = fullname;
    }
    if(email){
        updatedata.email = email;
    }
    if(username){
        updatedata.username = username;
    }

    const updatedUser = await UserModel.findOneAndUpdate({username : verify}, updatedata, {new : true});
    updatedUser.save();

    return res.status(200).json(updatedUser);

}

module.exports = {
    userDataController,
    profileUpdate,
    postController
};