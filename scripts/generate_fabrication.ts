import fs from "fs";
import path from "path";
import { LASER_SHEETS, PETG_STL_LIST } from "../src/data/thingbotSpecs";
import {
  generateBomCsv,
  generateFullFabricationJson,
  generateLaserSheetDxf,
  generateLaserSheetSvg,
  generateStlAsciiForPart,
} from "../src/utils/fabricationExport";

const outBase = path.resolve(process.cwd(), "public/fabrication");
const dxfDir = path.join(outBase, "dxf");
const svgDir = path.join(outBase, "svg");
const stlDir = path.join(outBase, "stl");

fs.mkdirSync(dxfDir, { recursive: true });
fs.mkdirSync(svgDir, { recursive: true });
fs.mkdirSync(stlDir, { recursive: true });

for (const sheet of LASER_SHEETS) {
  const dxfFilename = `${sheet.id}.dxf`;
  const svgFilename = `${sheet.id}.svg`;
  fs.writeFileSync(path.join(dxfDir, dxfFilename), generateLaserSheetDxf(sheet), "utf8");
  fs.writeFileSync(path.join(svgDir, svgFilename), generateLaserSheetSvg(sheet), "utf8");
  console.log(`Generated laser sheet: ${dxfFilename} & ${svgFilename}`);
}

for (const stl of PETG_STL_LIST) {
  const stlFilename = `${stl.id}.stl`;
  fs.writeFileSync(path.join(stlDir, stlFilename), generateStlAsciiForPart(stl), "utf8");
  console.log(`Generated 3D STL part: ${stlFilename}`);
}

const csvPath = path.join(outBase, "bom_bot3_mau_c.csv");
const jsonPath = path.join(outBase, "ho_so_che_tao_bot3_mau_c.json");
fs.writeFileSync(csvPath, generateBomCsv(), "utf8");
fs.writeFileSync(jsonPath, generateFullFabricationJson(), "utf8");
console.log(`Generated BOM CSV & Fabrication JSON package in /public/fabrication/`);
