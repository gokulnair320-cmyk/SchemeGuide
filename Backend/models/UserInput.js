// This is NOT a mongoose model.
// This class just cleans and normalizes frontend input.

class UserInput {
  constructor(data) {
    this.firstName = data.firstName || "";
    this.lastName = data.lastName || "";

    this.age = data.age ? Number(data.age) : null;
    this.gender = data.gender || null;
    this.caste = data.caste || null;
    this.category = data.category || null;
    this.minority = data.minority || null;
    this.maritalStatus = data.maritalStatus || null;

    this.state = data.state || null;
    this.area = data.area || null;

    this.disability = data.disability || "No";
    this.disabilityPercentage = data.disabilityPercentage
      ? Number(data.disabilityPercentage)
      : null;

    this.isStudent = data.isStudent || null;
    this.employmentType = data.employmentType || null;
    this.isGovEmployee = data.isGovEmployee || null;
    this.occupation = data.occupation || null;

    this.isBPL = data.isBPL || null;
    this.bplType = data.bplType || null;

    this.income = data.income ? Number(data.income) : null;
    this.annualIncome = data.annualIncome ? Number(data.annualIncome) : null;
    this.familyIncome = data.familyIncome ? Number(data.familyIncome) : null;
    this.familyAnnualIncome = data.familyAnnualIncome
      ? Number(data.familyAnnualIncome)
      : null;
    this.parentIncome = data.parentIncome ? Number(data.parentIncome) : null;
  }
}

module.exports = UserInput;
