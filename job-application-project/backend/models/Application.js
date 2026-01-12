import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
    // =========================
    // APPLICATION DETAILS
    // =========================
    dateOfApplication: {
      type: String,
      trim: true
    },
    positionApplied: {
      type: String,
      trim: true
    },
    employmentType: {
      type: String, // Full-Time / Course / Intern
      trim: true
    },

    // =========================
    // PERSONAL INFORMATION
    // =========================
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    nationality: {
      type: String,
      trim: true
    },
    address: {
      type: String,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true
    },
    dob: {
      type: String
    },
    yearsOfWork: {
      type: String
    },
    bloodGroup: {
      type: String,
      trim: true
    },
    maritalStatus: {
      type: String,
      trim: true
    },
    aadharNo: {
      type: String,
      trim: true
    },

    // =========================
    // EDUCATIONAL BACKGROUND
    // =========================
    education: [
      {
        degree: {
          type: String,
          trim: true
        },
        institute: {
          type: String,
          trim: true
        },
        yearOfGraduate: {
          type: String
        },
        grade: {
          type: String,
          trim: true
        },
        city: {
          type: String,
          trim: true
        }
      }
    ],

    // =========================
    // EMPLOYMENT HISTORY
    // =========================
    employmentHistory: [
      {
        company: {
          type: String,
          trim: true
        },
        position: {
          type: String,
          trim: true
        },
        year: {
          type: String
        },
        reasonForLeaving: {
          type: String,
          trim: true
        }
      }
    ],

    // =========================
    // SKILLS & TRAINING
    // =========================
    skills: [
      {
        achievement: {
          type: String,
          trim: true
        },
        level: {
          type: String,
          trim: true
        },
        year: {
          type: String
        },
        institute: {
          type: String,
          trim: true
        }
      }
    ],

    // =========================
    // FAMILY DETAILS
    // =========================
    familyDetails: [
      {
        name: {
          type: String,
          trim: true
        },
        relationship: {
          type: String,
          trim: true
        },
        occupation: {
          type: String,
          trim: true
        }
      }
    ],

    // =========================
    // EMERGENCY CONTACT
    // =========================
    emergencyContact: {
      name: {
        type: String,
        trim: true
      },
      relationship: {
        type: String,
        trim: true
      },
      occupation: {
        type: String,
        trim: true
      },
      qualification: {
        type: String,
        trim: true
      },
      city: {
        type: String,
        trim: true
      },
      phone: {
        type: String,
        trim: true
      }
    },

    // =========================
    // JOINING DETAILS
    // =========================
    joiningDetails: {
      joiningDate: {
        type: String
      },
      fees: {
        type: String
      },
      firstInstallmentDate: {
        type: String
      },
      secondInstallmentDate: {
        type: String
      },
      thirdInstallmentDate: {
        type: String
      },
      companyName: {
        type: String,
        trim: true
      },
      receivingPerson: {
        type: String,
        trim: true
      },
      receivingPersonSignature: {
        type: String
      },
      hrNameSignature: {
        type: String
      }
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Application", ApplicationSchema);