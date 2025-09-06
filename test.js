// Array Methods
const users = [
  { id: 1, name: "John", email: "john.s@gmail.com" },
  { id: 2, name: "Mary", email: "marysocute@gmail.com" },
  { id: 3, name: "Somchai", email: "yourdad@gmail.com" }
];

for (let i = 0; i < users.length; i++) {
  console.log(users[i].name);
}

console.log("-------------------");

for (const user of users) {
  console.log(user.name);
}

console.log("-------------------");

users.forEach((user) => {
  console.log(user.name);
});
console.log("-----------");

const userNames = users.map((user) => user.name);

console.log(userNames);

const product = [
    { name: 'ปากกา', stock: 10 },
    { name: 'ดินสอ', stock: 15 },
    { name: 'ยางลบ', stock: 8 },
    { name: 'ไม้บรรทัด', stock: 12 },
];

const lowStock = product.filter(product => product.stock < 10)

console.log(lowStock);

const cartItems = [
    { name: 'เสื้อยืด', price: 199, quantity: 4},
    { name: 'กางเกง', price: 250, quantity: 8},
    { name: 'รองเท้า', price: 620, quantity: 2},
    { name: 'หมวก', price: 199, quantity: 12},
];

//for...of
let totalPrice = 0

for (const item of cartItems) {
    totalPrice += item.price * item.quantity;
}

console.log(totalPrice);
//reduce ค่ารวม

totalPrice = cartItems.reduce((total, currentItem) => {
    return total + (currentItem.price * currentItem.quantity)
}, 16);

console.log(`มูลค่ารวทั้งหมด ${totalPrice} บาท`);

//find 
const findResult = cartItems.find(item => item.name == 'หมวก')

console.log(findResult);

const players = [
    { name: 'Messi' , scores: 177},
    { name: 'Ronaldo' , scores: 190},
    { name: 'Neymar' , scores: 142},
    { name: 'Fiama' , scores: 255},
]

//แสดงชื่อของ player ที่ได้ score เกิน150 เรียงจากมากไปน้อย
const highScorePlayers = players.filter( players => players.scores > 150);
console.log(highScorePlayers);

const sortHighScores = highScorePlayers.sort((a, b) => b.scores - a.scores);
console.log(sortHighScores);

const nameHiplayer = sortHighScores.map(players => players.name);
console.log(nameHiplayer);

const topScores = players
    .filter(players => players.scores > 150)
    .sort((a, b) => b.scores - a.scores)
    .map(players => players.name);

console.log(topScores)

const someResult = players.some(players => players.scores > 500);
console.log(someResult);

const everyResult = players.every(players => players.scores > 200);
console.log(everyResult);