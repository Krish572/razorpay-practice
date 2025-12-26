import axios from "axios";
import {BrowserRouter, Route, Routes, useLocation, useSearchParams} from "react-router-dom"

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
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Product/>}/>
          <Route path="/paymentSuccess" element={<PaymentSuccessPage/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

function PaymentSuccessPage(){
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference");
  return (
    <>
      {
        reference && (
          <>
            <h1>Payment Success</h1>
            <span>Payment ID : <strong>{reference}</strong></span>
          </>
        )
      }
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
