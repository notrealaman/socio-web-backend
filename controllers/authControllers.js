const UserModel = require('../models/User')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'your_jwt_secret_key';

const LoginController = async (req, res) => {
    const { username, password } = req.body;
    const user = await UserModel.findOne({ username });

    if (!user) {
        return res.status(404).send({
            success: false,
            message: "No Username Found"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).send({
            success: false,
            message: "Incorrect Password"
        });
    }

    const jwtPayload = {
        id: user._id,
        username: user.username
    };

    return res.status(200).cookie('sessionid', jwt.sign(jwtPayload, secret)).json(user);
};

const RegisterController = async (req, res) => {
    const { fullname, username, password, email } = req.body;
    const getUser = await UserModel.findOne({ username });
    const getEmail = await UserModel.findOne({ email });

    if (getUser) {
        return res.status(409).send({
            success: false,
            message: "Username already taken"
        });
    }
    if (getEmail) {
        return res.status(409).send({
            success: false,
            message: "Email already registered"
        });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new UserModel({ fullname, username, password: hashedPassword, email });
    await newUser.save();

    const jwtPayload = {
        id: newUser._id,
        username: newUser.username
    };

    return res.status(201).cookie('sessionid', jwtPayload, {
        httpOnly: true,                              // cannot access via JS
        secure: process.env.NODE_ENV === 'production', // true for HTTPS in prod
        sameSite: 'lax',                             // for same-site dev; for true cross-domain + HTTPS use 'none'
        maxAge: 7 * 24 * 60 * 60 * 1000              // 7 days
      }).json(newUser);


};

module.exports = {
    LoginController,
    RegisterController,
};