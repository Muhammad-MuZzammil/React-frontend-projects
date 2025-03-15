import { useState } from "react";
import "./App.css";
import produce from "immer";
import Cart from "./cart";
import Navbar from "./Navbar";
import ExpendableText from "./ExpendableText";

// function App() {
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

// const [bugs, setBugs] = useState([
//   { id: 1, title: "Bug 1", fixed: false },
//   { id: 2, title: "Bug 2", fixed: false },
// ]);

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

//   const [cartItems, setCartItems] = useState(["Product1", "Product2"]);
//   return (
//     <div>
//       <Navbar cartItemsCount={cartItems.length} />
//       <Cart cartItems={cartItems} onClear={ () => setCartItems([])} />
//     </div>
//   );
// }

// function App() {
// const [game, setGame] = useState({
//   id: 1,
//   player: {
//     name: "John",
//   },
// });
// const [pizza, setPizza] = useState({
//   name: "Spicy Pepperoni",
//   toppings: ["Mashroom"],
// });
// const handleClick = () => {
// setGame({...game, id:2, player: {...game.player, name: 'demonz'}})
// setGame(
//   produce((draft) => {
//      draft.id = 2;
//      draft.player.name = "demonz";
//   })
// );
//   setPizza({...pizza, toppings: [...pizza.toppings, 'Olives']});
// };
// return (
// <>
{
  /* <h1>{game.id}</h1>
      <h1>{game.player.name}</h1> */
}
{
  /* <h1>{pizza.name}</h1>
      <h1>{pizza.toppings}</h1>
      <button onClick={handleClick}>Click Me</button>
    </>
  );
} */
}

// function App() {
//   const [cart, setCart] = useState({
//     discount: 0.1,
//     items: [
//       { id: 1, title: "Product 1", quantity: 1 },
//       { id: 2, title: "Product 2", quantity: 1 },
//     ],
//   });

//   const handleClick = () => {
//     setCart({
//       ...cart,
//       // items: [...cart.items, { id: 2, title: "saad", quantity: 3 }],
//       items: cart.items.map(item => item.id === 1 ? {...item, quantity: item.quantity + 1} : item)
//     });
//   };

//   return (
//     <>
//       <h1>{cart.items.map((item) => <h1 key={item.id}>{JSON.stringify(item)}</h1>)}</h1>
//       <button onClick={handleClick}>click me</button>
//     </>
//   );
// }

function App(){
  return (
    <>
    <ExpendableText maxChars={20}>
    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Optio debitis pariatur dolorum nihil eos veniam adipisci, deserunt magnam quae omnis asperiores provident consectetur dicta laboriosam illo vero doloremque, vel nemo? Deleniti odit, debitis pariatur eligendi harum numquam maxime dolore ad, repellat iusto, earum vero illo fugit quo eaque voluptatem consequuntur beatae ab consequatur consectetur! Nam, explicabo obcaecati perspiciatis nostrum itaque, ea cumque hic consequuntur sint, rem voluptatem non optio. Nobis consequatur ex ullam saepe necessitatibus voluptatum inventore omnis modi eius! Quod reiciendis, error a, nesciunt libero vel ullam illum ea illo nobis eveniet laborum debitis suscipit voluptatibus dolor ab natus?
    </ExpendableText>
    </>
  )
}

export default App;
