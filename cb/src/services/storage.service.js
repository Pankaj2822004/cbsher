// const ImageKit = require('@imagekit/nodejs');

// const imagekit = new ImageKit({

//   privateKey: "private_4eCBSMUIZf9CCKaQGh7J9z9Aug=",

// });

// async function uploadFile(buffer) {
//   const result = await imagekit.files.upload({
//     file: buffer.toString("base64"),
//     fileName: "image.jpg",
//   });

//   return result;
// }

// module.exports = uploadFile;
const ImageKit = require('@imagekit/nodejs');

const imagekit = new ImageKit({
  publicKey: "public_50V2B2FiluRgt1JyBkTajP69lFU=",
  privateKey: "private_74eCBSMUIZf9CCKaQGh7J9z9Aug=",
  urlEndpoint: "https://ik.imagekit.io/enwdqgziq",
});

async function uploadFile(buffer) {
  try {
    const result = await imagekit.files.upload({
      file: buffer.toString("base64"),
      fileName: `image.jpg`,
    });

    return result;
  } catch (err) {
    console.error("Upload Error:", err);
    throw err;
  }
}

module.exports = uploadFile;