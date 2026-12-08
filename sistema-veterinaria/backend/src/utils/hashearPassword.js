import bcrypt from "bcrypt";

const hashearPassword = (password) => bcrypt.hash(password, 12);

export default hashearPassword;
