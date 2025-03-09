import { useState } from "react";
import "./App.css";
import produce from "immer";
import Cart from "./cart";
import Navbar from "./Navbar";

function App() {
  //  single Object

  //   const [drink, setDrink] = useState({
  //   title: "Americano",
  //   price: 5
  //  });

  // nested object

  // const [customer, setCustomer] = useState({
  //   name: "John",
  //   address: {
  //     city: "Karachi",
  //     zipCode: 75950,
  //   },
  // });

  // const handleClick = () => {
  //   // setDrink({...drink, price: 6})
  //   // console.log(drink)
  //   setCustomer({
  //     ...customer,
  //     address: { ...customer.address, zipCode: 213123 },
  //   });
  //   console.log(customer);
  // };

  // return (
  //   <div>
  //     {/* {drink.price} */}
  //     {JSON.stringify(customer)}
  //     <button onClick={handleClick}>Click me</button>
  //   </div>
  // );

  // handling Array

  // const [tags, setTags] = useState(['happy', 'cheerful']);

  //  handling Array of Objects

  const [bugs, setBugs] = useState([
    { id: 1, title: "Bug 1", fixed: false },
    { id: 2, title: "Bug 2", fixed: false },
  ]);

  // const handleClick = () => {
  //Add
  // setTags([...tags, 'excited'])
  // remove
  // setTags(tags.filter((tag) => tag !== 'happy'))
  // update
  // setTags(tags.map((tag) => tag === 'happy' ? 'happiness' : tag))

  // with map
  // setBugs(
  //   bugs.map((bug) => (bug.id === 1 ? { ...bug, fixed: true } : bug))
  // );

  // with Immer Library (mutate Object just like in JS Object)
  //  reference  video 10 simplifying update Logice with Immer
  //   setBugs(produce((draft) => {
  //     const bug = draft.find(bug => bug.id === 1);
  //     if(bug) bug.fixed = true
  //   }))
  //   console.log(bugs)
  // };
  // return (
  //   <div>
  //     {bugs.map((bug) => (
  //       <p key={bug.id}>{bug.id} {bug.fixed ? 'Fixed' : 'New'}</p>
  //     ))}
  //     <button onClick={handleClick}>Click me</button>
  //   </div>
  // );

  const [cartItems, setCartItems] = useState(["Product1", "Product2"]);
  return (
    <div>
      <Navbar cartItemsCount={cartItems.length} />
      <Cart cartItems={cartItems} onClear={ () => setCartItems([])} />
    </div>
  );
}

export default App;
