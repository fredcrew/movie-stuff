import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;

const generateToken = (user) => {
  const payload = {
    id: user.id,
    userNameCheck: user.UserNameCheck,
  };

  const options = {
    expiresIn: "21d",
  };

  return jwt.sign(payload, secret, options);
};

export default generateToken;
