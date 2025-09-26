let dataTable = [{ v1: 10, v2: 20 }]; // Demo data

exports.getDataTable = (req, res) => {
  res.json(dataTable);
};

exports.setDataTable = (req, res) => {
  dataTable = req.body;
  res.json({ status: "ok", data: dataTable });
};