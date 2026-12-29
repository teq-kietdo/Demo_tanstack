// Possible values for each attribute
const colors = [
  "Gray",
  "Black",
  "White",
  "Red",
  "Blue",
  "Green",
  "Yellow",
  "Silver",
];
const makes = [
  "BMW",
  "Audi",
  "Mercedes",
  "Toyota",
  "Honda",
  "Ford",
  "Chevrolet",
  "Tesla",
];
const models = [
  "3 Series",
  "A4",
  "C-Class",
  "Camry",
  "Accord",
  "Mustang",
  "Impala",
  "Model 3",
];
const years = Array.from({ length: 24 }, (_, i) => 2000 + i); // Years from 2000 to 2023

// Function to generate a random car entry
function generateRandomCar() {
  return {
    color: colors[Math.floor(Math.random() * colors.length)],
    make: makes[Math.floor(Math.random() * makes.length)],
    model: models[Math.floor(Math.random() * models.length)],
    year: years[Math.floor(Math.random() * years.length)],
  };
}

// Generate 1000 random car data entries
export const randomCars = Array.from({ length: 200 }, generateRandomCar);
console.log(randomCars);

// Convert to JSON string
export const randomCarsJSON = JSON.stringify(randomCars, null, 4);
