import mongoose from "mongoose";

const hotelSettingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: "default",
    },
    hotelName: {
      type: String,
      default: "InnSight",
      trim: true,
    },
    timezoneOffsetMinutes: {
      type: Number,
      default: 330,
    },
    assistedDispatch: { type: Boolean, default: false },
    escalationEnabled: {
      type: Boolean,
      default: true,
    },
    escalationCheckIntervalSeconds: {
      type: Number,
      default: 30,
      min: 10,
    },
    defaultSlaMinutes: {
      type: Number,
      default: 30,
      min: 5,
    },
    aiFloorplanEnabled: {
      type: Boolean,
      default: false,
    },
    allowGuestCustomDining: {
      type: Boolean,
      default: true,
    },
    updatedByName: {
      type: String,
      default: "System",
      trim: true,
    },
    aiVoiceEnabled: {
      type: Boolean,
      default: true,
    },
    aiAutoAssignEnabled: {
      type: Boolean,
      default: true,
    },
    locationStaleSeconds: {
      type: Number,
      default: 300,
      min: 30,
    },
    acceptanceTimeoutSeconds: {
      type: Number,
      default: 300,
      min: 30,
    },
    scoringWeights: {
      type: new mongoose.Schema(
        {
          skillMatch: { type: Number, default: 35 },
          travelTime: { type: Number, default: 25 },
          workload: { type: Number, default: 20 },
          aiSuitability: { type: Number, default: 15 },
          locationFreshness: { type: Number, default: 5 },
        },
        { _id: false },
      ),
      default: () => ({
        skillMatch: 35,
        travelTime: 25,
        workload: 20,
        aiSuitability: 15,
        locationFreshness: 5,
      }),
    },
  },
  { timestamps: true },
);

const HotelSetting = mongoose.model("HotelSetting", hotelSettingSchema);

export default HotelSetting;
