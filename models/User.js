import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    address: { type: String, required: true, trim: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    register_at: { type: Date, default: Date.now },

    day_of_week: { type: Number, min: 0, max: 6 },

    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] },
    },
  },
  { versionKey: false },
);

userSchema.pre("save", function (next) {
  if (this.isNew) {
    this.day_of_week = this.register_at.getDay();
    this.location = {
      type: "Point",
      coordinates: [this.longitude, this.latitude],
    };
  }
  next();
});

userSchema.index({ day_of_week: 1 });
userSchema.index({ location: "2dsphere" });
userSchema.index({ status: 1 });

export default mongoose.model("User", userSchema);
