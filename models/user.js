const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "alumni", "admin"],
      default: "student",
    },

    profileImage: {
      type: String,
      default: "",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
    
    isProfileComplete: {
      type: Boolean,
      default: false,
    },

    interests: {
      branch: String,
      year: String,
      phoneNumber: String,
      careerPaths: [String],
      skills: [String],
      goals: [String],
      headline: { type: String, default: "" },
      location: { type: String, default: "" }
    },

    profile: {
      bio: { type: String, default: "" },
      coverImage: { type: String, default: "" },
      education: [
        {
          level: String, // e.g., Graduation
          field: String, // e.g., Electronics And telecommunication
          year: String
        }
      ],
      skills: [String],
      certificates: [String],
      projects: [String],
      hobbies: [String],
      posts: [{
        image: String,
        caption: String,
        description: String,
        createdAt: { type: Date, default: Date.now }
      }]
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
module.exports = User;