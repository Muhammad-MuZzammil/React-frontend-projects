import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button/Button";
// import ListGroup from "./components/ListGroup";
import {ListGroupStyledComp, ListGroup } from "./components/ListGroup";
import {BsCalendar} from 'react-icons/bs'
import './App.css'
import Like from "./components/Like/Like";
function App() {
  let items = ["Ney York", "London", "San Francisco", "Tokyo", "Paris"];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };
  const [alertVisible, setAlertVisibility] = useState(false);

  // return (
  //   <div>
  //     <ListGroup
  //       items={items}
  //       heading="Cities"
  //       onSelectItem={handleSelectItem}
  //     />
  //     {/* <BsCalendar size="40" color="black"/> This is how to add icons */}
  //   </div>
  // );
  return (
  <div>
    {/* {alertVisible && <Alert onClose={() => setAlertVisibility(false)}>
      Hello World
    </Alert>} */}
    {/* <Button color="primary" onClick={() => setAlertVisibility(true)}>
      My Button
    </Button> */}

    <Button onClick={() => {}}>My Button</Button>
    {/* <Like onClick={() => console.log("Clicked")} /> */}
  </div>
  );
}

export default App;
