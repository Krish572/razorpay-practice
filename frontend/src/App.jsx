import axios from "axios";

const products = [{
    id: 1,
    name: "Mobile",
    price: 10000
  },
  {
    id: 2,
    name: "shirt",
    price: 5000
  }
]


function App() {
  return (
    <>
      <Product/>
    </>
  )
}

function Product() {

  async function getKey (){
    const response = await axios.get("http://localhost:3000/getKey");
    return response.data.key;
  }

  async function buyProduct(product){

    const response = await axios.post("http://localhost:3000/payment", {amount: product.price});

    const {order} = response.data;
    console.log(order);

    const key = await getKey()
    

    const options = {
        key,
        amount: order.amount,
        currency: 'INR',
        name: 'Krishna',
        description: 'Test Transaction',
        order_id: order.id, 
        callback_url: 'http://localhost:3000/payment-success', 
        prefill: {
          name: 'Gaurav Kumar',
          email: 'gaurav.kumar@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#F37254'
        },
      };

      const rzp = new Razorpay(options);
      rzp.open();
  }

  return (
    <>
      {
        products.map((product) => (
          <div key={product.id}>
            <h1>{product.name}</h1>
            <span>{product.price}</span>
            <button onClick={() => buyProduct(product)}>puchase</button>
          </div>
        ))
      }
    </>
  )
}

export default App
