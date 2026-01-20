const Scheme = require("../models/Scheme");
const { filterEligibleSchemes } = require("../utils/eligibilityEngine");
const UserInput = require("../models/UserInput");

const getAllSchemes = async (req, res) => {
  try {
    const schemes = await Scheme.find();
    res.json(schemes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch schemes" });
  }
};

const checkEligibility = async (req, res) => {
  try {
    const user = new UserInput(req.body); // ✅ NORMALIZED USER
    const schemes = await Scheme.find();

    const eligibleSchemes = filterEligibleSchemes(user, schemes);
    console.log("NORMALIZED USER INPUT:", user);

    res.json(eligibleSchemes);
  } catch (err) {
    console.error("Eligibility error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = {
  getAllSchemes,
  checkEligibility
};
