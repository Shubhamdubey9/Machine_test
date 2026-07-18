import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const WEEKDAY_NAMES = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const normalizeEmail = (email) => email.trim().toLowerCase();

const userResponse = (user, token) => ({
  status_code: "200",
  message: "User created successfully",
  data: {
    name: user.name,
    email: user.email,
    address: user.address,
    latitude: user.latitude,
    longitude: user.longitude,
    status: user.status,
    register_at: user.register_at,
    token,
  },
});

const parseDays = (weekNumber) => {
  return weekNumber
    .split(",")
    .map((rawDay) => Number(rawDay.trim()))
    .filter(
      (day) => Number.isInteger(day) && day >= 0 && day < WEEKDAY_NAMES.length,
    );
};

export const createUserService = async ({
  name,
  email,
  password,
  address,
  latitude,
  longitude,
}) => {
  const normalizedEmail = normalizeEmail(email);
  const alreadyExists = await User.exists({ email: normalizedEmail });

  if (alreadyExists) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    address,
    latitude,
    longitude,
  });

  const token = generateToken(user._id);
  return userResponse(user, token);
};

export const changeUsersStatusService = async (userId) => {
  if (userId) {
    const user = await User.findById(userId);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    const nextStatus = user.status === "active" ? "inactive" : "active";
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { status: nextStatus },
      { new: true },
    );

    return {
      status_code: "200",
      message: "User status toggled successfully",
      data: {
        id: updatedUser._id,
        status: updatedUser.status,
      },
    };
  }

  await User.updateMany({}, [
    {
      $set: {
        status: {
          $cond: [{ $eq: ["$status", "active"] }, "inactive", "active"],
        },
      },
    },
  ]);

  return {
    status_code: "200",
    message: "All user statuses have been toggled successfully",
  };
};

export const getDistanceService = async (
  userId,
  destination_latitude,
  destination_longitude,
) => {
  const point = [Number(destination_longitude), Number(destination_latitude)];

  if (point.some(Number.isNaN)) {
    const error = new Error("Destination coordinates must be valid numbers");
    error.statusCode = 422;
    throw error;
  }

  const [nearest] = await User.aggregate([
    {
      $geoNear: {
        near: {
          type: "Point",
          coordinates: point,
        },
        distanceField: "distanceInMeters",
        spherical: true,
        query: { _id: userId },
      },
    },
    { $project: { _id: 0, distanceInMeters: 1 } },
  ]);

  if (!nearest) {
    const error = new Error("User location not found");
    error.statusCode = 404;
    throw error;
  }

  const distanceKm = (nearest.distanceInMeters / 1000).toFixed(2);
  return {
    status_code: "200",
    message: "Distance fetched successfully",
    distance: `${distanceKm}km`,
  };
};

export const getUserListingService = async (week_number) => {
  const selectedDays = parseDays(week_number);

  const pipeline = [
    { $match: { day_of_week: { $in: selectedDays } } },
    { $project: { _id: 0, name: 1, email: 1, day_of_week: 1 } },
    {
      $group: {
        _id: "$day_of_week",
        users: { $push: { name: "$name", email: "$email" } },
      },
    },
  ];

  const results = await User.aggregate(pipeline).allowDiskUse(true);

  const data = selectedDays.reduce((acc, day) => {
    acc[WEEKDAY_NAMES[day]] = [];
    return acc;
  }, {});

  for (const row of results) {
    data[WEEKDAY_NAMES[row._id]] = row.users;
  }

  return {
    status_code: "200",
    message: "User listing fetched successfully",
    data,
  };
};
