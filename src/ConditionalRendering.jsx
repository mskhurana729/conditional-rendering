//Let’s say you have a PackingList component rendering several Items, which can be marked as packed or not:

// function Item({ name }) {
//   return <li className="item">{name}</li>;
// }
// export function PackingList() {
//   return (
//     <section>
//       <h1>Sally Ride's Packing List</h1>
//       <ul>
//         <Item isPacked={true} name="Space Suit" />
//         <Item isPacked={true} name="Helmet" />
//         <Item isPacked={false} name="Photo of Tam" />
//       </ul>
//     </section>
//   );
// }

// function Item({ name, isPacked }) {
//   if (isPacked) {
//     return <li className="item">{name} ✅</li>;
//   } else {
//     return <li className="item">{name}</li>;
//   }
// }
// function Item({ name, isPacked }) {
//   if (isPacked) {
//     return null;
//   } else {
//     return <li className="item">{name}</li>;
//   }
// }
// function Item({ name, isPacked }) {
//   return (
//     <li className="item">
//       {name} {isPacked ? '✅' : null}
//     </li>
//   );
// }
// function Item({ name, isPacked }) {
//   return <li className="item">{isPacked ? <del>{name} ✅</del> : name}</li>;
// }

// Logical && operator
// function Item({ name, isPacked }) {
//   return (
//     <li className="item">
//       {name} {isPacked && '✅'}
//     </li>
//   );
// }

// Conditionally assigning jsx to a variable
// function Item({ name, isPacked }) {
//   let itemContent = name;
//   if (isPacked) {
//     itemContent = name + '✅';
//   }
//   return <li className="item">{itemContent}</li>;
// }

// this works for arbitrary jsx too
function Item({ name, isPacked }) {
  let itemContent = name;
  if (isPacked) {
    itemContent = <del>{name} ✅</del>;
  }
  return <li className="item">{itemContent}</li>;
}

export function PackingList() {
  return (
    <section>
      <h1>Packing List</h1>
      <ul>
        <Item isPacked={true} name="Santa" />
        <Item isPacked={false} name="elf" />
      </ul>
    </section>
  );
}
