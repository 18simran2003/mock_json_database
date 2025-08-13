const fs = require("fs");
const filePath = requre("../database.json");

async function readData() {
  try {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    throw new Error("Error reading data: " + error.message);
  }
}

async function writeData() {
  try {
    const data = await fs.writeFile(filePath, jison.stringify(data, null, 2));
    return JSON.parse(data);
  } catch (error) {
    throw new Error("Error reading data: " + error.message);
  }
}

module.exports = {
    readData,
    writeData
    };
