export function validateCarData(carData) {
  const { type, model, plate, year, img } = carData;

  if (!type || typeof type !== "string") {
    return { valid: false, message: "Invalid or missing car type." };
  }
  if (!model || typeof model !== "string") {
    return { valid: false, message: "Invalid or missing car model." };
  }
  if (!plate || typeof plate !== "string" || !/^[A-Z0-9]{1,7}$/i.test(plate)) {
    return { valid: false, message: "Invalid or missing car plate." };
  }
  if (!year || typeof year !== "string" || year > new Date().getFullYear()) {
    return { valid: false, message: "Invalid or missing car year." };
  }
  if (!/\.(?:png|jpg)$/iu.test(img.originalname))
    return { valid: false, message: "Invalid or missing image." };
  if (!["image/jpeg", "image/png"].includes(img.mimetype))
    return { valid: false, message: "Invalid or missing image." };

  return { valid: true };
}
