let customers = [
    {
        name: "Bob Ross",
        email: "bobross@gmail.com",
        purchases: ["Brush", "Paint"]
    },
    {
        name: "John Smith",
        email: "johnsmith@gmail.com",
        purchases: ["Canvas"]
    },
    {
        name: "Peter Parker",
        email: "peterparker@gmail.com",
        purchases: ["Pen", "Paper", "Cup"]
    }
];

// Adds a new customer
customers.push({
    name: "Bruce Wayne",
    email: "brucewayne@gmail.com",
    purchases: ["Markers"]
});

//Removes the first customer
customers.shift();

//Update email of an existing customer
customers[0].email = "johnsmith@outlook.com";

//Add a new purchase for an existing customer
customers[1].purchases.push("Notebook");

//Displays Customer Information
customers.forEach(customer => {
    console.log(
        `Name: ${customer.name}, Email: ${customer.email}, Total Purchases: ${customer.purchases.length}`
    );
});