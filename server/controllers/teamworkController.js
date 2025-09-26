let comments = [];

exports.getComments = (req, res) => {
  res.json(comments);
};

exports.addComment = (req, res) => {
  comments.push(req.body.comment);
  res.json({ status: "ok", comments });
};