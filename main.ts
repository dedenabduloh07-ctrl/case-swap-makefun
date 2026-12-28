import fs from "node:fs";

const inputName = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + inputName);

for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    data[index] = byte ^ 32;
  }
}

const outputName = inputName.slice(0, -3) + ".out";
fs.writeFileSync("/output/" + outputName, data);
