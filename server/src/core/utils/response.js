export const sendSuccess = (
  res,
  data,
  message,
  statusCode = 200,
  meta
) => {
  const responsePayload = {
    success: true,
    data,
    ...(message && { message }),
    ...(meta && { meta }),
  };
  return res.status(statusCode).json(responsePayload);
};

export const sendError = (
  res,
  message = 'An error occurred',
  statusCode = 400,
  errors
) => {
  const responsePayload = {
    success: false,
    message,
    ...(errors && { errors }),
  };
  return res.status(statusCode).json(responsePayload);
};
