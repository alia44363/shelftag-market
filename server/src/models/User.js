import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required."],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[a-z0-9_]{3,20}$/, "Username must be 3–20 letters, numbers or _."],
    },
    // We never save the real password, only its bcrypt hash.
    // select: false means it is NOT returned by queries unless we ask for it.
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
