function customRender(reactElement, container) {
  const domElement = document.createElement(reactElement.type);
  domElement.innerHTML = reactElement.children;

  for (const prop in reactElement.props) {
    if (prop === 'children') continue;
    domElement.setAttribute(prop, reactElement.props[prop]);
  }

  container.appendChild(domElement);
}

const reactElement = {
  type: 'a',
  props: {
    href: 'https://google.com',
    target: '_blank'
  },
  children: 'Click me to visit Google'
};

const mainContainer = document.querySelector('#root');

customRender(reactElement, mainContainer);














// function customRender(reactElement, container) {
//   const domElement = document.createElement(reactElement.type);

//   // Set attributes (href, target, class, etc.)
//   for (const prop in reactElement.props) {
//     if (prop === 'children') continue;
//     domElement.setAttribute(prop, reactElement.props[prop]);
//   }

//   // Handle children: text, a single element, or an array of elements
//   const children = reactElement.children;

//   if (typeof children === 'string') {
//     domElement.innerHTML = children;
//   } else if (Array.isArray(children)) {
//     children.forEach((child) => {
//       if (typeof child === 'string') {
//         domElement.appendChild(document.createTextNode(child));
//       } else {
//         // Recursively render the nested element inside this element
//         customRender(child, domElement);
//       }
//     });
//   } else if (children) {
//     // Single nested element object
//     customRender(children, domElement);
//   }

//   container.appendChild(domElement);
// }

// // Example: a <div> containing a <p> and an <a> link
// const reactElement = {
//   type: 'div',
//   props: {
//     id: 'box',
//     style: 'border: 1px solid #ccc; padding: 12px;'
//   },
//   children: [
//     {
//       type: 'p',
//       props: {},
//       children: 'Click the link below:'
//     },
//     {
//       type: 'a',
//       props: {
//         href: 'https://google.com',
//         target: '_blank'
//       },
//       children: 'Visit Google'
//     }
//   ]
// };

// const mainContainer = document.querySelector('#root');
// customRender(reactElement, mainContainer);