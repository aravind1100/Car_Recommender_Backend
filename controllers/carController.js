import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const carsPath = path.join(__dirname, '../utils/cars.json');

const cars = JSON.parse(fs.readFileSync(carsPath, 'utf8'));

export const recommendCars = (req, res) => {
  try {
    const { brand, model, variant, price, bodytype } = req.body;
    
    let filteredCars = cars;
    
    if (brand && brand.trim() !== "" && brand.toLowerCase() !== "any") {
      filteredCars = filteredCars.filter(car => car.brand.toLowerCase() === brand.trim().toLowerCase());
    }
    
    if (model && model.trim() !== "" && model.toLowerCase() !== "any") {
      filteredCars = filteredCars.filter(car => car.model.toLowerCase() === model.trim().toLowerCase());
    }
    
    if (variant && variant.trim() !== "" && variant.toLowerCase() !== "any") {
      filteredCars = filteredCars.filter(car => car.variant.toLowerCase() === variant.trim().toLowerCase());
    }
    
    if (bodytype && bodytype.trim() !== "" && bodytype.toLowerCase() !== "any") {
      filteredCars = filteredCars.filter(car => car.bodyType.toLowerCase() === bodytype.trim().toLowerCase());
    }
    
    if (price !== undefined && price !== null && price !== "") {
      const parsedPrice = parseFloat(price);
      if (!isNaN(parsedPrice)) {
        filteredCars = filteredCars.filter(car => car.priceLakhs <= parsedPrice);
      }
    }
    
    res.status(200).json(filteredCars);
  } catch (error) {
    console.error(`Error filtering cars: ${error.message}`);
    res.status(500).json({ error: "Failed to recommend cars due to an internal server error" });
  }
};
