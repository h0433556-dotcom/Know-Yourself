export default async ({ req, res, log, error }) => {
  log("Know Yourself function started");

  return res.json({
    success: true,
    message: "Know Yourself backend is working!"
  });
};
