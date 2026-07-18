import asyncHandler from "../utils/asyncHandler.js";
import {
  createUserService,
  changeUsersStatusService,
  getDistanceService,
  getUserListingService,
} from "../services/userService.js";

export const createUser = asyncHandler(async (req, res) => {
  const payload = req.body;
  const response = await createUserService(payload);
  res.status(200).json(response);
});

export const changeUsersStatus = asyncHandler(async (req, res) => {
  const response = await changeUsersStatusService(
    req.body?.userId || req.query?.userId,
  );
  res.status(200).json(response);
});

export const getDistance = asyncHandler(async (req, res) => {
  const { destination_latitude, destination_longitude } = req.body;
  const response = await getDistanceService(
    req.user._id,
    destination_latitude,
    destination_longitude,
  );
  res.status(200).json(response);
});

export const getUserListing = asyncHandler(async (req, res) => {
  const response = await getUserListingService(req.query.week_number);
  res.status(200).json(response);
});
