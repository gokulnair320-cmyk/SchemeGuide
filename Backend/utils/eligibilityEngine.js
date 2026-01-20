const isEligible = (user, scheme) => {

  // --- AGE ---
  if (scheme.minAge && user.age && user.age < scheme.minAge) {
    return false;
  }
  if (scheme.maxAge && user.age && user.age > scheme.maxAge) {
    return false;
  }

  // --- GENDER ---
  if (scheme.allowedGenders?.length > 0) {
    if (!scheme.allowedGenders.includes(user.gender)) {
      return false;
    }
  }

  // --- AREA ---
  if (scheme.allowedAreas?.length > 0) {
    if (!scheme.allowedAreas.includes(user.area)) {
      return false;
    }
  }

  // --- CATEGORY / CASTE ---
  if (scheme.socialCategories?.length > 0) {
    if (!scheme.socialCategories.includes(user.category)) {
      return false;
    }
  }

  // --- MINORITY ---
  if (scheme.minorityRequirement) {
    if (scheme.minorityRequirement !== "Any") {
      if (scheme.minorityRequirement === "Yes" && user.minority !== "Yes") {
        return false;
      }
      if (scheme.minorityRequirement === "No" && user.minority === "Yes") {
        return false;
      }
    }
  }

  // --- MARITAL STATUS ---
  if (scheme.allowedMaritalStatuses?.length > 0) {
    if (!scheme.allowedMaritalStatuses.includes(user.maritalStatus)) {
      return false;
    }
  }

  // --- DISABILITY ---
  if (scheme.disabilityRequirement) {
    if (scheme.disabilityRequirement === "Yes" && user.disability !== "Yes") {
      return false;
    }
  }

  // Disability percentage
  if (scheme.minDisabilityPercentage && user.disabilityPercentage) {
    if (user.disabilityPercentage < scheme.minDisabilityPercentage) {
      return false;
    }
  }

  // --- INCOME ---
  if (scheme.maxIncome && user.annualIncome) {
    if (user.annualIncome > scheme.maxIncome) {
      return false;
    }
  }

  if (scheme.maxFamilyIncome && user.familyAnnualIncome) {
    if (user.familyAnnualIncome > scheme.maxFamilyIncome) {
      return false;
    }
  }

  if (scheme.maxParentIncome && user.parentIncome) {
    if (user.parentIncome > scheme.maxParentIncome) {
      return false;
    }
  }

  // --- BPL REQUIREMENT ---
  if (scheme.bplRequirement && scheme.bplRequirement !== "Any") {
    if (scheme.bplRequirement === "Yes" && user.isBPL !== "Yes") {
      return false;
    }
    if (scheme.bplRequirement === "No" && user.isBPL === "Yes") {
      return false;
    }
  }

  // --- BPL TYPE ---
  if (scheme.allowedBplTypes?.length > 0) {
    if (!scheme.allowedBplTypes.includes(user.bplType)) {
      return false;
    }
  }

  // --- STUDENT STATUS ---
  if (scheme.studentRequirement && scheme.studentRequirement !== "Any") {
    if (scheme.studentRequirement === "Yes" && user.isStudent !== "Yes") {
      return false;
    }
    if (scheme.studentRequirement === "No" && user.isStudent === "Yes") {
      return false;
    }
  }

  // --- EMPLOYMENT TYPE ---
  if (scheme.allowedEmploymentTypes?.length > 0) {
    if (!scheme.allowedEmploymentTypes.includes(user.employmentType)) {
      return false;
    }
  }

  // --- OCCUPATION ---
  if (scheme.allowedOccupations?.length > 0) {
    if (!user.occupation) return false;
    if (!scheme.allowedOccupations.includes(user.occupation)) {
      return false;
    }
  }


  // --- GOV EMPLOYEE LOGIC ---
  if (scheme.govEmployeeRequirement && scheme.govEmployeeRequirement !== "Any") {
    if (scheme.govEmployeeRequirement === "Yes" && user.isGovEmployee !== "Yes") {
      return false;
    }
    if (scheme.govEmployeeRequirement === "No" && user.isGovEmployee === "Yes") {
      return false;
    }
  }

  // --- STATE ---
  if (scheme.state && scheme.state !== "ALL") {
    if (scheme.state !== user.state) {
      return false;
    }
  }

  return true;
};


const filterEligibleSchemes = (user, schemes) => {
  return schemes.filter(scheme => isEligible(user, scheme));
};

module.exports = { filterEligibleSchemes };
