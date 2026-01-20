const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: String, // State / Central
  state: String, // "ALL" for central

  // 🌍 Demographic rules
  minAge: Number,
  maxAge: Number,
  allowedGenders: [String],           // ["Male", "Female", "Other"]
  allowedAreas: [String],             // ["Urban", "Rural"]
  socialCategories: [String],         // ["SC", "ST", "OBC", "GENERAL"]
  minorityRequirement: {              // Yes / No / Any
    type: String,
    enum: ["Yes", "No", "Any"],
    default: "Any"
  },
  allowedMaritalStatuses: [String],   // ["Single", "Married", "Widow"]

  // ♿ Disability rules
  disabilityRequirement: {            // Yes / No / Any
    type: String,
    enum: ["Yes", "No", "Any"],
    default: "Any"
  },
  minDisabilityPercentage: Number,

  // 📚 Education / Student rules
  studentRequirement: {               // Yes / No / Any
    type: String,
    enum: ["Yes", "No", "Any"],
    default: "Any"
  },
  minEducationLevel: String,          // "10th", "12th", "Graduate", etc.

  // 💼 Employment rules
  allowedEmploymentTypes: [String],   // ["Unemployed", "Employed", "Self-employed"]
  govEmployeeRequirement: {           // Yes / No / Any
    type: String,
    enum: ["Yes", "No", "Any"],
    default: "Any"
  },
  allowedOccupations: [String],       // ["Farmer", "Worker", etc.]

  // 💰 Income / BPL rules
  maxIncome: Number,                  // user's annualIncome
  maxFamilyIncome: Number,            // familyAnnualIncome
  maxParentIncome: Number,            // parentIncome

  bplRequirement: {                   // Yes / No / Any
    type: String,
    enum: ["Yes", "No", "Any"],
    default: "Any"
  },
  allowedBplTypes: {                  // ["AAY", "BPL"]
    type: [String],
    default: []
  },

  // 🔗 External info
  link: String
});

module.exports = mongoose.model("Scheme", schemeSchema);
