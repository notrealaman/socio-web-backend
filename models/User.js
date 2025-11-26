const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        trim: true,
        maxlength: 25
    },
    username: {
        type: String,
        trim: true,
        maxlength: 25,
        unique: true
    },
    email: {
        type: String,
        trim: true,
        unique: true
    },
    password: {
        type: String
    },
    followers: [{
        type: mongoose.Types.ObjectId,
        ref: 'user'}],
    following: [{
        type: mongoose.Types.ObjectId,
        ref: 'user'}],
    avatar: {
        type: String,
        default: 'https://res.cloudinary.com/dv4hnx6jk/image/upload/v1690998233/default_avatar_qxqz6h.png'
    },
    postsCount: {
        type: Number,
        default: 0
    },
    posts :[{
        type: mongoose.Types.ObjectId,
        ref: 'post'
    }],
    bio :{
        type : String,
        maxlength : 150,
        default : "Edit Bio"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('user', userSchema);