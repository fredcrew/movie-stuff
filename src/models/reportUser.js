const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  reportedUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  reasons: {
    type: Map,
    of: Number, // counts per reason
    default: {},
  },
  totalReports: {
    type: Number,
    default: 0,
  },
  lastReportedAt: {
    type: Date,
    default: Date.now,
  },
  reporters: [
    {
      reporterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      reason: { type: String, required: true },
      createdAt: { type: Date, default: Date.now },
    },
  ],
});

const ReportModel =
  mongoose.models.Report || mongoose.model("Report", reportSchema);

module.exports = ReportModel;
