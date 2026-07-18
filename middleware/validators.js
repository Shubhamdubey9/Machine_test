import { body, query, validationResult } from "express-validator";

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      status_code: "422",
      message: errors.array()[0].msg,
      errors: errors.array(),
    });
  }
  next();
};

const createUserValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Enter a valid email address"),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("address").trim().notEmpty().withMessage("Address is required"),
  body("latitude")
    .notEmpty()
    .withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude must be between -90 and 90"),
  body("longitude")
    .notEmpty()
    .withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude must be between -180 and 180"),
  handleValidation,
];

const distanceValidation = [
  body("destination_latitude")
    .notEmpty()
    .withMessage("destination_latitude is required")
    .isFloat({ min: -90, max: 90 })
    .withMessage("destination_latitude must be between -90 and 90"),
  body("destination_longitude")
    .notEmpty()
    .withMessage("destination_longitude is required")
    .isFloat({ min: -180, max: 180 })
    .withMessage("destination_longitude must be between -180 and 180"),
  handleValidation,
];

const listingValidation = [
  query("week_number")
    .notEmpty()
    .withMessage("week_number is required, e.g. week_number=0,2,3")
    .matches(/^[0-6](,[0-6])*$/)
    .withMessage(
      "week_number must be comma separated digits 0-6 (0=Sunday ... 6=Saturday)",
    ),
  handleValidation,
];

export { createUserValidation, distanceValidation, listingValidation };
