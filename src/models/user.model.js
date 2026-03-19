const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      Type: String,
      required: true,
      minlength: 6,
    },
    profile_pic: {
      type: String,
    },
    savePost: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
      },
    ],
    posts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "posts",
      },
    ],
    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    bio: {
      type: String,
    },
    google_id: {
      type: String,
    },
    provider: "GOOGLE",
    isPrivate: {
      type: Boolean,
      default: false,
    },
  },
  {
    timeseries: true,
  },
);

userSchema.pre("save", async function (next) {
  try {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (error) {
    console.log("Error while bcrypt password");
    next(error);
  }
});

userSchema.methods.generateJWT = async function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
};

userSchema.methods.comparePass = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

let UserModel = mongoose.model("users", userSchema);
module.exports = UserModel;
