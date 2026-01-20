import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EligibilityPage.css";
console.log("Eligible Schemes Page Loaded");


const categories = [
  { value: "Unemployed", icon: "🔍", label: "Unemployed" },
  { value: "Student", icon: "📚", label: "Student" },
  { value: "Working Professional", icon: "💼", label: "Working Professional" },
  { value: "Self Employed / Business", icon: "🏪", label: "Self Employed" },
  { value: "Farmer", icon: "🌾", label: "Farmer" },
  { value: "Senior Citizen", icon: "👴", label: "Senior Citizen" },
  { value: "Homemaker", icon: "🏠", label: "Homemaker" },
  { value: "Person with Disability", icon: "♿", label: "Person with Disability" },
];

const incomeRanges = [
  { value: "Below ₹1 Lakh", label: "Below ₹1 Lakh" },
  { value: "₹1 – 2.5 Lakh", label: "₹1 – 2.5 Lakh" },
  { value: "₹2.5 – 5 Lakh", label: "₹2.5 – 5 Lakh" },
  { value: "Above ₹5 Lakh", label: "Above ₹5 Lakh" },
];

const stepInfo = [
  { title: "Basic Details", description: "Tell us about yourself" },
  { title: "Your Category", description: "Select your occupation" },
  { title: "Income Details", description: "Your annual income range" },
];

function EligibilityPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState("next");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    caste: "",
    state: "",
    area: "",
    disability: "No",
    disabilityPercentage: "",
    minority: "",
    maritalStatus: "",
    category: "",
    income: "",

    // Step 2
    isStudent: "",
    employmentType: "",
    isGovEmployee: "",

    // NEW FOR STEP 3
    isBPL: "",
    bplType: "",
    familyIncome: "",
    parentIncome: "",
    occupation: "",
    annualIncome: "",
    familyAnnualIncome: "",
  });

  const totalSteps = 3;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setDirection("next");
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setDirection("prev");
      setCurrentStep(currentStep - 1);
    }
  };



const handleSubmit = async () => {
  try {
    const formattedData = {
      ...formData,
      age: Number(formData.age),
      income:
        formData.income === "Below ₹1 Lakh"
          ? 100000
          : formData.income === "₹1 – 2.5 Lakh"
            ? 250000
            : formData.income === "₹2.5 – 5 Lakh"
              ? 500000
              : 1000000,
      category: formData.category.toUpperCase(),
    };

    console.log("Sending to backend:", formattedData);

    const res = await fetch("http://localhost:5000/api/eligibility", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formattedData),
    });

    const data = await res.json();
    console.log("Response from backend:", data);

    // ⭐ The important part — navigate with state
    navigate("/eligible-schemes", {
      state: {
        eligibleSchemes: data.eligibleSchemes || data, // backend returns either
      },
    });
  } catch (error) {
    console.error("Submit error:", error);

    // 🔥 Navigate with empty list on failure
    navigate("/eligible-schemes", {
      state: { eligibleSchemes: [] },
    });
  }
};


  return (
    <div className="eligibility-wrapper">
      <div className="eligibility-page">
        <div className="eligibility-card">
          <div className="card-layout">
            {/* LEFT PANEL */}
            <div className="left-panel">
              <div className="progress-section">
                <h3>Step {currentStep}</h3>
                <p className="step-label">{stepInfo[currentStep - 1].title}</p>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  />
                </div>
                <p className="levels-left">
                  {totalSteps - currentStep === 0
                    ? "Final step!"
                    : `${totalSteps - currentStep} step${totalSteps - currentStep > 1 ? "s" : ""} remaining`}
                </p>

                {/* Step Indicators */}
                <div className="step-indicators">
                  {stepInfo.map((step, index) => (
                    <div
                      key={index}
                      className={`step-indicator ${currentStep === index + 1
                        ? "active"
                        : currentStep > index + 1
                          ? "completed"
                          : ""
                        }`}
                    >
                      <span className="step-number">
                        {currentStep > index + 1 ? "✓" : index + 1}
                      </span>
                      <span>{step.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="nav-buttons">
                <button
                  className="nav-btn secondary"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  ← Previous
                </button>
                {currentStep < totalSteps ? (
                  <button className="nav-btn primary" onClick={nextStep}>
                    Next →
                  </button>
                ) : null}
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="right-panel">
              <div key={currentStep} className={`step-content ${direction}`}>
                <div className="step-header">
                  <h2>{stepInfo[currentStep - 1].title}</h2>
                  <p>{stepInfo[currentStep - 1].description}</p>
                </div>

                {/* STEP 1: Basic Details */}
                {currentStep === 1 && (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label>First Name</label>
                        <input
                          type="text"
                          placeholder="Enter your first name"
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({ ...formData, firstName: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Last Name</label>
                        <input
                          type="text"
                          placeholder="Enter your last name"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({ ...formData, lastName: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Age</label>
                        <input
                          type="number"
                          placeholder="Enter your age"
                          value={formData.age}
                          onChange={(e) =>
                            setFormData({ ...formData, age: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label>Gender</label>
                        <select
                          value={formData.gender}
                          onChange={(e) =>
                            setFormData({ ...formData, gender: e.target.value })
                          }
                        >
                          <option value="">Select gender</option>
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>State of Residence</label>
                        <select
                          value={formData.state}
                          onChange={(e) =>
                            setFormData({ ...formData, state: e.target.value })
                          }
                        >
                          <option value="">Select state</option>
                          <option>Maharashtra</option>
                          <option>Gujarat</option>
                          <option>Karnataka</option>
                          <option>Tamil Nadu</option>
                          <option>Kerala</option>
                          <option>Delhi</option>
                          <option>Uttar Pradesh</option>
                          <option>Rajasthan</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Area</label>
                        <select
                          value={formData.area}
                          onChange={(e) =>
                            setFormData({ ...formData, area: e.target.value })
                          }
                        >
                          <option value="">Select area</option>
                          <option>Urban</option>
                          <option>Rural</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Do you have a disability?</label>
                        <select
                          value={formData.disability}
                          onChange={(e) =>
                            setFormData({ ...formData, disability: e.target.value })
                          }
                        >
                          <option>No</option>
                          <option>Yes</option>
                        </select>
                      </div>
                      {/* added on my own */}
                      <div className="form-group">
                        <label>Caste</label>
                        <select
                          value={formData.caste}
                          onChange={(e) =>
                            setFormData({ ...formData, caste: e.target.value })
                          }
                        >
                          <option value="">Select Caste</option>
                          <option>General</option>
                          <option>OBC</option>
                          <option>PVTG</option>
                          <option>SC</option>
                          <option>ST</option>
                          <option>DNT</option>
                        </select>
                      </div>
                    </div>

                    {/* Disability Status: Only for No */}
                    {formData.disability === "No" && (
                      <div className="form-group">
                        <label>Do you belong to a minority community?</label>
                        <select
                          value={formData.minority}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              minority: e.target.value
                            })
                          }
                        >
                          <option value="">Select</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}

                    {/* Disability Status: Only for Yes */}
                    {formData.disability === "Yes" && (
                      <div className="form-group">
                        <label>Disability Percentage</label>
                        <input
                          type="number"
                          min="1"
                          max="100"
                          placeholder="Enter disability percentage"
                          value={formData.disabilityPercentage}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              disabilityPercentage: e.target.value
                            })
                          }
                        />
                      </div>
                    )}

                    {/* Marital Status: Only for Female & age >= 18 */}
                    {formData.gender === "Female" && Number(formData.age) >= 18 && (

                      <div className="form-group">
                        <label>Marital Status</label>
                        <select
                          value={formData.maritalStatus}
                          onChange={(e) =>
                            setFormData({ ...formData, maritalStatus: e.target.value })
                          }
                        >
                          <option value="">Select marital status</option>
                          <option>Married</option>
                          <option>Unmarried</option>
                          <option>Widow</option>
                          <option>Divorced</option>
                        </select>
                      </div>

                    )}


                  </>
                )}

                {/* STEP 2: Category */}
                {currentStep === 2 && (
                  <>
                    {/* 1️⃣ Are you a student? */}
                    <div className="form-group">
                      <label>Are you a student?</label>
                      <select
                        value={formData.isStudent}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            isStudent: e.target.value,

                            // Reset sub-fields
                            employmentType: "",
                            isGovEmployee: ""
                          })
                        }
                      >
                        <option value="">Select</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>

                    {/* 2️⃣ If NOT a student → show employment status */}
                    {formData.isStudent === "No" && (
                      <div className="form-group">
                        <label>Employment Status</label>
                        <select
                          value={formData.employmentType}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              employmentType: e.target.value,
                              isGovEmployee: "" // reset
                            })
                          }
                        >
                          <option value="">Select employment type</option>
                          <option value="Unemployed">Unemployed</option>
                          <option value="Employed">Employed</option>
                          <option value="Self-Employed">Self-Employed / Entrepreneur</option>
                        </select>
                      </div>
                    )}

                    {/* 3️⃣ If Employed → ask gov employee */}
                    {formData.employmentType === "Employed" && (
                      <div className="form-group">
                        <label>Are you a Government employee?</label>
                        <select
                          value={formData.isGovEmployee}
                          onChange={(e) =>
                            setFormData({ ...formData, isGovEmployee: e.target.value })
                          }
                        >
                          <option value="">Select</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    )}
                  </>
                )}


                {/* STEP 3: Income */}
                {currentStep === 3 && (
                  <>
                    {/* STUDENT PATH */}
                    {formData.isStudent === "Yes" && (
                      <>
                        {/* Ask BPL */}
                        <div className="form-group">
                          <label>Are you from the BPL category?</label>
                          <select
                            value={formData.isBPL}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                isBPL: e.target.value,
                                bplType: "",
                                familyIncome: "",
                                parentIncome: ""
                              })
                            }
                          >
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>
                        </div>

                        {/* BPL = YES → BPL Condition */}
                        {formData.isBPL === "Yes" && (
                          <div className="form-group">
                            <label>Are you in any of the following conditions — Destitute, Penury, Extreme Hardship, Distress?</label>
                            <select
                              value={formData.bplType}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  bplType: e.target.value,
                                  familyIncome: "",
                                  parentIncome: ""
                                })
                              }
                            >
                              <option value="">Select</option>
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                          </div>
                        )}

                        {/* BPL = NO → Ask incomes */}
                        {formData.isBPL === "No" && (
                          <>
                            <div className="form-group">
                              <label>Annual Household / Family Income</label>
                              <input
                                type="number"
                                value={formData.familyIncome}
                                onChange={(e) => setFormData({ ...formData, familyIncome: e.target.value })}
                              />
                            </div>

                            <div className="form-group">
                              <label>Parent / Guardian Annual Income</label>
                              <input
                                type="number"
                                value={formData.parentIncome}
                                onChange={(e) => setFormData({ ...formData, parentIncome: e.target.value })}
                              />
                            </div>
                          </>
                        )}
                      </>
                    )}

                    {formData.isStudent === "No" && formData.employmentType === "Unemployed" && (
                      <>
                        <div className="form-group">
                          <label>Are you from BPL category?</label>
                          <select
                            value={formData.isBPL}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                isBPL: e.target.value,
                                bplType: "",
                                familyIncome: "",
                                parentIncome: ""
                              })
                            }
                          >
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>
                        </div>

                        {formData.isBPL === "Yes" && (
                          <div className="form-group">
                            <label>Are you in any of the following conditions —
                              Destitute / Penury / Extreme Hardship / Distress?</label>
                            <select
                              value={formData.bplType}
                              onChange={(e) => setFormData({ ...formData, bplType: e.target.value })}
                            >
                              <option value="">Select</option>
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                          </div>
                        )}

                        {formData.isBPL === "No" && (
                          <div className="form-group">
                            <label>Annual Family Income</label>
                            <input
                              type="number"
                              value={formData.familyIncome}
                              onChange={(e) => setFormData({ ...formData, familyIncome: e.target.value })}
                            />
                          </div>
                        )}
                      </>
                    )}

                    {formData.employmentType === "Employed" && formData.isGovEmployee === "Yes" && (
                      <>
                        <div className="form-group">
                          <label>Your Annual Income</label>
                          <input
                            type="number"
                            value={formData.annualIncome}
                            onChange={(e) => setFormData({ ...formData, annualIncome: e.target.value })}
                          />
                        </div>

                        <div className="form-group">
                          <label>Family Annual Income</label>
                          <input
                            type="number"
                            value={formData.familyAnnualIncome}
                            onChange={(e) => setFormData({ ...formData, familyAnnualIncome: e.target.value })}
                          />
                        </div>
                      </>
                    )}

                    {formData.employmentType === "Employed" && formData.isGovEmployee === "No" && (
                      <>
                        <div className="form-group">
                          <label>Your Occupation</label>
                          <input
                            type="text"
                            value={formData.occupation}
                            onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                          />
                        </div>

                        {/* BPL SELECT */}
                        <div className="form-group">
                          <label>Are you from the BPL (Below Poverty Line) category?</label>
                          <select
                            value={formData.isBPL}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                isBPL: e.target.value,

                                // reset all deeper fields
                                bplType: "",
                                familyIncome: "",
                                parentIncome: ""
                              })
                            }
                          >
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>
                        </div>

                        {/* BPL = YES → Ask Condition */}
                        {formData.isBPL === "Yes" && (
                          <div className="form-group">
                            <label>
                              Are you in any of the following conditions —
                              Destitute / Penury / Extreme Hardship / Distress?
                            </label>
                            <select
                              value={formData.bplType}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  bplType: e.target.value,

                                  // reset these fields since BPL YES does NOT use income
                                  familyIncome: "",
                                  parentIncome: ""
                                })
                              }
                            >
                              <option value="">Select</option>
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                          </div>
                        )}

                        {/* BPL = NO → Ask Income Fields */}
                        {formData.isBPL === "No" && (
                          <>
                            <div className="form-group">
                              <label>Annual Household / Family Income</label>
                              <input
                                type="number"
                                placeholder="Enter family income"
                                value={formData.familyIncome}
                                onChange={(e) =>
                                  setFormData({ ...formData, familyIncome: e.target.value })
                                }
                              />
                            </div>

                            <div className="form-group">
                              <label>Parent / Guardian Annual Income</label>
                              <input
                                type="number"
                                placeholder="Enter parent/guardian income"
                                value={formData.parentIncome}
                                onChange={(e) =>
                                  setFormData({ ...formData, parentIncome: e.target.value })
                                }
                              />
                            </div>
                          </>
                        )}

                      </>
                    )}

                    {formData.employmentType === "Self-Employed" && (
                      <>
                        <div className="form-group">
                          <label>Your Occupation</label>
                          <input
                            type="text"
                            value={formData.occupation}
                            onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                          />
                        </div>

                        {/* BPL SELECT */}
                        <div className="form-group">
                          <label>Are you from the BPL (Below Poverty Line) category?</label>
                          <select
                            value={formData.isBPL}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                isBPL: e.target.value,

                                // reset all deeper fields
                                bplType: "",
                                familyIncome: "",
                                parentIncome: ""
                              })
                            }
                          >
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>
                        </div>

                        {/* BPL = YES → Ask Condition */}
                        {formData.isBPL === "Yes" && (
                          <div className="form-group">
                            <label>
                              Are you in any of the following conditions —
                              Destitute / Penury / Extreme Hardship / Distress?
                            </label>
                            <select
                              value={formData.bplType}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  bplType: e.target.value,

                                  // reset these fields since BPL YES does NOT use income
                                  familyIncome: "",
                                  parentIncome: ""
                                })
                              }
                            >
                              <option value="">Select</option>
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                          </div>
                        )}

                        {/* BPL = NO → Ask Income Fields */}
                        {formData.isBPL === "No" && (
                          <>
                            <div className="form-group">
                              <label>Annual Household / Family Income</label>
                              <input
                                type="number"
                                placeholder="Enter family income"
                                value={formData.familyIncome}
                                onChange={(e) =>
                                  setFormData({ ...formData, familyIncome: e.target.value })
                                }
                              />
                            </div>

                            <div className="form-group">
                              <label>Parent / Guardian Annual Income</label>
                              <input
                                type="number"
                                placeholder="Enter parent/guardian income"
                                value={formData.parentIncome}
                                onChange={(e) =>
                                  setFormData({ ...formData, parentIncome: e.target.value })
                                }
                              />
                            </div>
                          </>
                        )}

                      </>
                    )}


                    {/* 5️⃣ Submit Button */}
                    <button className="submit-btn" onClick={handleSubmit}>
                      Find Eligible Schemes
                    </button>
                  </>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EligibilityPage;
