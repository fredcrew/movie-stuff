import jwt from "jsonwebtoken";

const generateToken = (user) => {
  const payload = {
    id: user.id,
    userNameCheck: user.UserNameCheck,
  };

  const secret = "jdfgJMNdfgFFG";

  const options = {
    expiresIn: "1h",
  };

  return jwt.sign(payload, secret, options);
};

export default generateToken;
