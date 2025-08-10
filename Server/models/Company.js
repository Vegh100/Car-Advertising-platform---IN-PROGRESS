import mongoose from "mongoose";

const CompanySchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  azonosito: { type: String, required: true },
  password: { type: String, required: true },
});
const Company = mongoose.model("Company", CompanySchema);

export default Company;
