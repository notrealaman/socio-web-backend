const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    content: {
        type: String,
        trim: true,
        maxlength: 500
    },
    data : {
        type : String
    },
    likes : [{
        type: mongoose.Types.ObjectId,
        ref: 'user'
    }],
    user : {
        type: mongoose.Types.ObjectId,
        ref: 'user'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('post', postSchema);