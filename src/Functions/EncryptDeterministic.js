import cryptoJS from "crypto-js";

function encryptDeterministic(data, key) {
  const dataWordArray = cryptoJS.enc.Utf8.parse(data);
  const keyWordArray = cryptoJS.enc.Utf8.parse(key);

  const encrypted = cryptoJS.AES.encrypt(dataWordArray, keyWordArray, {
    mode: cryptoJS.mode.ECB,
    padding: cryptoJS.pad.NoPadding,
  });

  return encrypted.toString();
}

export default encryptDeterministic;
