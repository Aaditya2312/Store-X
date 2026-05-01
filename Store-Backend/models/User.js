import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },
    password: { type: String, required: true },
    phone: {
        type: String,
        match: [/^\d{10}$/, "Phone number must be 10 digits"] // adjust as per country
    },

    address: [
        {
            address: {
                type: String,
                required: true,
            },
            pincode: {
                type: String,
                required: true,
                match: [/^\d{6}$/, "Pincode must be 6 digits"],
            },
            isDefault: {
                type: Boolean,
                default: true
            }
        },
    ]
});

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Method to compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);

