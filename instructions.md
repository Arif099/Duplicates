# Instructions  

Create a function `detectDuplicates(array)` using for..of loops where it tells what are the duplicates. You can also use [.include()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes).

```js
const animals = ['dog', 'cat', 'bird', 'fish', 'cat', 'dog', 'lion'];
console.log(`Animals: ${animals}`)

const duplicatedAnimals = detectDuplicates(animals)
console.log(`Duplicated animals: ${duplicatedAnimals}`)
```

Output:
```
Animals: dog,cat,bird,fish,cat,dog,lion
Duplicated animals: dog,cat
```