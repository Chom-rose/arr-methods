const products = [
  {
    id: 101,
    name: "หูฟังบลูทูธ Sony",
    category: "Electronics",
    price: 4590,
    stock: 15,
  },
  {
    id: 102,
    name: "คีย์บอร์ด Mechanical",
    category: "Electronics",
    price: 2800,
    stock: 8,
  },
  {
    id: 201,
    name: "หนังสือ The Pragmatic Programmer",
    category: "Books",
    price: 850,
    stock: 30,
  },
  {
    id: 202,
    name: "หนังสือ Clean Code",
    category: "Books",
    price: 799,
    stock: 0,
  }, // สินค้าหมด
  {
    id: 301,
    name: "แก้วกาแฟ Starbucks",
    category: "Lifestyle",
    price: 550,
    stock: 25,
  },
];

const user = {
  name: "สมศักดิ์",
  shoppingCart: [
    { productId: 101, quantity: 1 }, //หูฟัง Sony 1 อัน
    { productId: 201, quantity: 2 },
    { productId: 102, quantity: 1 },
    { productId: 202, quantity: 1 },
    { productId: 301, quantity: 1 },
  ],
};

function processCart(customer, productList){
    console.log(
        `------- ประมวลผล สมศักดิ์ "${customer.name}" --------`
    );
    //วนลูปสินค้าในตะกร้า เพื่อสร้างarrayใหม่
    const enrichedCart = customer.shoppingCart.map((item) => {
        const productDetails = productList.find((p) => p.id === item.productId);

        //check ว่าสินค้าใน stock (productDetails.stock) มีพอให้ลูกค้าไหม (item.quantity)
       if (productDetails.stock < item.quantity) {
        console.log(`⚠สินค้า "${productDetails.name}"ไม่เพียงพอ`);
       }

       return {
        ...productDetails,
        quantity: item.quantity,
        subtotal: productDetails.price * item.quantity,
       };
    });

    const availableItem = enrichedCart.filter(item => item !== null);

    //คำนวณราคารวม totalPrice => reduct
    const totalPrice = availableItem.reduce((a ,b) => {
        return a+b.price
    })
    
    //เรียงรายการสินค้าจากราคาสูงไปต่ำ => sort
    const sortItem = availableItem.sort((a,b) => b.availableItem - a.availableItem)

    sortItem.forEach(item => {
        //หูฟังบลูทูธ Sony x 1 | ราคา: 4,990 บาท => for.each/for..of
        console.log(`'${index + 1}' '${item.name}' x '${item.quantity}' | ราคา '${item.subtotal}' ฿`);
    });
    //แสดงยอดรวมสุทธิ
}
processCart(user, products)