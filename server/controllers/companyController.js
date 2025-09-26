exports.getCompanyInfo = (req, res) => {
  res.json({ name: "Demo Company", users: ["Alice", "Bob"] });
};