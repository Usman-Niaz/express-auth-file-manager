import { CustomError } from "../util/customError.util.js";
export const errorHandler = (err, req, res, next) => {
  if (err instanceof CustomError) {
    return res.status(err.statuscode).json({ 
      StatusCode: err.statuscode,  
      Message: err.message,
    });
  }

  return res.status(500).json({
    StatusCode: 500,
    Message: err.message || "Internal Server Error",
  });
};
