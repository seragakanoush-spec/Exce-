exports.calculateFormula = (req, res) => {
  const { formula } = req.body;
  let result = "Invalid";
  if (/^=SUM\((\d+),(\d+)\)$/i.test(formula)) {
    const [, a, b] = formula.match(/^=SUM\((\d+),(\d+)\)$/i);
    result = Number(a) + Number(b);
  }
  res.json({ result });
};