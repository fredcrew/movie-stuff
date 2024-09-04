import jwt from "jsonwebtoken";

const generateToken = (user) => {
  const payload = {
    id: user.id,
    userNameCheck: user.UserNameCheck,
  };

  const secret = "jdfgJMNdfgFFG";

  const options = {
    expiresIn: "4d",
  };

  return jwt.sign(payload, secret, options);
};

export default generateToken;
