const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const uploadFIle = async (file, fileName) => {
  try {
    const result = await imagekit.upload({
      file: file, // can be Buffer or base64
      fileName: fileName,
    });
    return result;
  } catch (error) {
    console.error("ImageKit upload error:", error);
    throw error;
  }
};

// Debug to confirm keys
console.log("PUBLIC:", process.env.IMAGEKIT_PUBLIC_KEY);
console.log(
  "PRIVATE:",
  process.env.IMAGEKIT_PRIVATE_KEY ? "Loaded ✅" : "Missing ❌"
);
console.log("URL:", process.env.IMAGEKIT_URL_ENDPOINT);

module.exports = { uploadFIle };
