// Exercise 1: Applying map()


const nums = [13, 87, 2, 89, 12, 4, 90, 63];


const numsTimesTwo = nums.map((num) => {
   return num * 2;
});

console.log(numsTimesTwo);


// Exercise 2: Array destructuring


const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];


const [firstIngredient, secondIngredient] = pizzaToppings;

console.log(firstIngredient);
console.log(secondIngredient);


// ! Exercise 3: Destructuring objects


const car = {
   make: 'Audi',
   model: 'Q5',
 };
 

 
 const { make, model } = car;

 console.log(make);
 console.log(model);


// Exercise 4: Applying the spread operator on arrays


const morePizzaToppings = ['Cheese', 'Sauce'];


const uncontroversialPizzaToppings = [...morePizzaToppings];
console.log(uncontroversialPizzaToppings);


// Exercise 5: Applying the spread operator on objects

const anotherCar = {
   make: 'Toyota',
   model: 'RAV4',
 };
 

 
 const myCar = { ...anotherCar };
 myCar.make = "Chevrolet";
 myCar.model = "Corvette";

 console.log(anotherCar);
 console.log(myCar);


// Exercise 6: Dynamic keys in objects


const propertyName = "username";

const userProfile = {
   [propertyName]: "JohnSmith",
};

console.log(userProfile);

//  Exercise 8: Default parameters


function describeThing(noun = "cat", adjective = "orange") {
   console.log(`The ${noun} is ${adjective}.`);
}

describeThing(); 
describeThing("dog", "black"); 

// Exercise 9: Ternary Operator


const pizza = 'tasty';



pizza === "tasty" ? console.log("yum") : console.log("yuck");


// Exercise 10: Boolean gates

// 10.1: Set language
const localLangConfig = null; 
const lang = localLangConfig || 'en'; 
console.log(lang);

// 10.2: Set website theme  
const savedUserTheme = null; 
const theme = savedUserTheme || 'light';
console.log(theme);


// Exercise 11: Optional chaining


const adventurer = {
   name: 'Alice',
 };
 

 console.log(adventurer.cat?.name);
 