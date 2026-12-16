export default {
  devIndicators: false,
  ...(process.env.STATIC_EXPORT === "true" && { output: "export" }),
};
