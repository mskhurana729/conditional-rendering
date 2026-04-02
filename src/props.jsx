// function Button() {
//   return <button>Click ME!</button>;
// }

// Lets use props so that we can use a single component with various variations

// function Button(props) {
//     const buttonStyle = {
//         color: props.color,
//         fontSize: props.fontSize + 'px',
//     };
//     return <button style={buttonStyle}>{props.text}</button>;
// }

// Prop destructuring

// function Button({ text, color, fontSize }) {
//   const buttonStyle = {
//     color: color,
//     fontSize: fontSize,
//   };
//   return <button style={buttonStyle}>{text}</button>;
// }

// export function App() {
//   return (
//     <div>
//       <Button text={'Click Me!'} color={'Blue'} fontSize={40} />
//       <Button text={'Click Me!'} color={'Blue'} fontSize={40} />
//       <Button text={'Click Me!'} color={'Blue'} fontSize={80} />
//     </div>
//   );
// }

// Default props

// function Button({ text = 'Click Me!', color = 'blue', fontSize = '24' }) {
//   const buttonStyle = {
//     color: color,
//     fontSize: fontSize + 'px',
//   };
//   return <button style={buttonStyle}>{text}</button>;
// }
// default props in some codebases particularly for class components

// Button.defaultProps={
//     text:'click me!',
//     color:'blue',
//     fontSize:12
// }

// export function App() {
//   return (
//     <div>
//       <Button color="Black" />
//       <Button fontSize="40" />
//       <Button text="Hello" />
//     </div>
//   );
// }
//
//

// Functions as props
// function Button({
//   text = 'Click Me!',
//   fontSize = '20px',
//   color = 'Blue',
//   handleClick,
// }) {
//   const buttonStyle = {
//     color: color,
//     fontSize: fontSize,
//   };
//   return (
//     <button onClick={handleClick} style={buttonStyle}>
//       {text}
//     </button>
//   );
// }
// export function App() {
//   //   function handleClick() {
//   //     window.location.href = 'https://www.google.com';
//   //   }
//   // we can refactor this function to accept a url parameter

//   const handleClick = (url = 'https://www.google.com') => {
//     window.location.href = url;
//   };
//   return (
//     <div>
//       <Button
//         handleClick={() => handleClick('https://www.theodinproject.com')}
//       />
//     </div>
//   );
// }

// Currying
// Currying is a transformation of functions that translates a function from callable as f(a,b,c) into callable as f(a)(b)(c)

export function App() {
  function curry(f) {
    return function (a) {
      return function (b) {
        return f(a, b);
      };
    };
  }
  // usage
  function sum(a, b) {
    return a + b;
  }
  let curriedSum = curry(sum);

  return alert(curriedSum(1)(2));
}
