import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

function MyApp() {
  const name = 'React';
  return (
    <div>
      {/* Only evaluated expressions go inside {} — not full JS statements */}
      <p>Hello {name}</p>
    </div>
  );
}

// Custom object (React's render doesn't accept this directly)
// const customElement = {
//   type: 'a',
//   props: {
//     href: 'https://google.com',
//     target: '_blank'
//   },
//   children: 'Click me'
// };

// Standard JSX element
const anotherElement = (
  <a href="https://google.com" target="_blank">
    Click me
  </a>
);

// What JSX gets compiled into under the hood
const reactElement = React.createElement(
  'a',
  { href: 'https://google.com', target: '_blank' },
  'Click me'
);

// const reactElement = React.createElement(
//   'div',
//   { id: 'box' },
//   React.createElement('p', null, 'Click the link below:'),
//   React.createElement(
//     'a',
//     { href: 'https://google.com', target: '_blank' },
//     'Visit Google'
//   )
// );

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    {/* // reactElement
    // You can also try rendering: */}
    <MyApp />
    <App />
    {/* // anotherElement */}
  </>

);