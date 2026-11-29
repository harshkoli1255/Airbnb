const mongoose = require('mongoose');
const {Schema} = mongoose;
const dbConnect = require('../config/db.js')

dbConnect().then(() => {
    console.log("Connection Successfull")
}).catch((err) => {
    console.log(err);
})

const orderSchema = new Schema({
    item : String,
    price: Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId, 
            ref: 'Order',
        }
    ]
})

// customerSchema.pre("findOneAndDelete", async () => {
//     console.log("PRE MIDDLEWARE");
// })

customerSchema.post("findOneAndDelete", async (customer) => {
    if(customer.orders.length > 0) {
        let result = await Order.deleteMany({ _id: {$in : customer.orders} });
        console.log(result);
    }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// const findCustomers = async () => {
//     let result = await Customer.find({}).populate("orders");
//     console.log(result[0]);;
// }

// findCustomers();

// const addCustomer = async () => {
//     let cust1 = new Customer({
//         name: "Rahul Kumar",
//     });
//     let order1 = await Order.findOne({item: "Chips"})
//     let order2 = await Order.findOne({item: "Chocolate"});

//     cust1.orders.push(order1);
//     cust1.orders.push(order2);
//     let result = await cust1.save();
//     console.log(result);
// }

// const addOrders = async () => {
//     let orders = await Order.insertMany([
//         {item: "Samosa", price: 12},
//         {item: "Chips", price: 10},
//         {item: "Chocolate", price: 20},
//     ]);
//     console.log(orders);
// }
// addOrders();

// addCustomer();
    
const addCust = async () => {
    let newCust = new Customer({
        name: "Karan Arjun",  
    })
    let newOrder = new Order({
        item: "Burger",
        price: 250,
    });
    newCust.orders.push(newOrder);
    await newOrder.save();
    await newCust.save();
    console.log("Added new Customer");
}

const delCust = async () => {
    let data = await Customer.deleteMany({_id : {$in : ["6a6ff8ddfb00b319dd2a5f94", "6a6ff981a9e4007f2b755269"]}})
    console.log(data);
}

// addCust();

// delCust();