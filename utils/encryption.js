import crypto from "crypto";

const algorithm = "aes-256-cbc";
const key = () => Buffer.from(process.env.ENCRYPTION_KEY);
// ENCRYPT
export const encrypt = (text) => {
  const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorithm, key(), iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  return {
    iv: iv.toString("hex"),
    content: encrypted
  };
};

// DECRYPT
export const decrypt = (encryptedData) => {
  const iv = Buffer.from(encryptedData.iv, "hex");

const decipher = crypto.createDecipheriv(algorithm, key(), iv);
  let decrypted = decipher.update(encryptedData.content, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
};