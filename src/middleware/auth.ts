import jwt from "jsonwebtoken";

async function protect(req, res, next) {
  let token: string;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }
  if (!token) {
    return res
      .status(401)
      .json({ message: "Not authorize to access this route" });
  }

  try {
    const decoded = jwt.verify(token, "abcd1234");
    req.uId = decoded._id;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Not authorize to access this route" });
  }
}

export { protect };
