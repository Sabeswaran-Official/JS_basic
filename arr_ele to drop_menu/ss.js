let fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple","Other"];

let dropdown = document.getElementById("fruitDropdown");

fruits.forEach(fruit => {
    let option = document.createElement("option");
    option.text = fruit;
    option.value = fruit.toLowerCase();
    dropdown.add(option);
});
