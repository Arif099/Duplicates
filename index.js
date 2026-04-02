// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function detectDuplicates(array) {
  const duplicates = [];
  const seen = [];

  for (const item of array) {
    if (!duplicates.includes(item) && seen.includes(item)) {
      duplicates.push(item);
    } else {
      seen.push(item);
    }
  }

  return duplicates;
}

const animals = ['dog', 'cat', 'bird', 'fish', 'cat', 'dog', 'lion', 'cat'];
console.log(`Animals: ${animals}`);

const duplicatedAnimals = detectDuplicates(animals);
console.log(`Duplicated animals: ${duplicatedAnimals}`);
