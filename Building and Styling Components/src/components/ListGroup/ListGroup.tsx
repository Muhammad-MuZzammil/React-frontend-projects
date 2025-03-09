// import { MouseEvent } from "react";
import { useState } from "react";
import styles from'./ListGroup.module.css'

// by convention some people use component name with props
// interface ListGroupProps

interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  // reference code
  //  const getMessage = () => items.length === 0 ? <p>No item found.</p> : null;
  // Event Handler
  //   const handleClick = (event: MouseEvent) => {console.log(event)}
  let [selectedIndex, setSelectedIndex] = useState(0);
  return (
    <>
      <h1>{heading}</h1>
      {/* {getMessage()} */}
      {items.length === 0 && <p>No item found.</p>}
      {/* added multiple classes in class name when we use CSS module */}
      {/* <ul className={[styles.listGroup, styles.container].join(' ')}> */} 
      <ul className='list-group'>
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            // onClick={handleClick}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
