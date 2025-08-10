import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  type: { type: String, required: true },
  model: { type: String, required: true },
  plate: { type: String, required: true },
  year: { type: Number, required: true },
  img: {
    data: Buffer,
    contentType: String,
    originalname: String,
  },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  validated: { type: Boolean, default: false },
  messages: [
    {
      sender: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
      content: { type: String, required: true },
      timestamp: { type: Date, default: Date.now },
    },
  ],
});

const Car = mongoose.model("Car", UserSchema);
export default Car;
