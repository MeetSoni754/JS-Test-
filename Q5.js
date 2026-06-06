
function checkFruitBasket(fruits) {
    const uniqueFruits = new Set(fruits);
    if (uniqueFruits.size === 1) {
        console.log("Single Type");
    } else {
        console.log("Mixed Basket");
    }
}

// Example 
const fruits1 = ["banana", "banana", "banana"];
checkFruitBasket(fruits1); 