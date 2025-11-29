// ============================================================================
// JAVASCRIPT FUNDAMENTALS FOR REACT - 3 HOUR CRASH COURSE
// ============================================================================

// ============================================================================
// PART 1: VARIABLES & DATA TYPES (15 min)
// ============================================================================

// Variables: let (reassignable), const (not reassignable)
let age = 25;
age = 26; // OK

const name = "John";
// name = "Jane"; // ERROR - cannot reassign const

// Data Types
const string = "Hello";
const number = 42;
const boolean = true;
const nullValue = null;
const undefinedValue = undefined;
const array = [1, 2, 3, 4, 5];
const object = { name: "John", age: 25 };

// ============================================================================
// PART 2: ARROW FUNCTIONS (20 min) - CRITICAL FOR REACT
// ============================================================================

// Traditional function
function greet(name) {
  return "Hello " + name;
}

// Arrow function - most common in React
const greetArrow = (name) => {
  return "Hello " + name;
};

// Arrow function - implicit return (one line)
const greetShort = (name) => "Hello " + name;

// No parameters
const sayHello = () => "Hello";

// One parameter (parentheses optional)
const double = num => num * 2;

// Multiple parameters
const add = (a, b) => a + b;

// REACT EXAMPLE:
const Button = ({ onClick, text }) => {
  return <button onClick={onClick}>{text}</button>;
};

// ============================================================================
// PART 3: TEMPLATE LITERALS (10 min)
// ============================================================================

const firstName = "John";
const lastName = "Doe";

// Old way
const fullName1 = firstName + " " + lastName;

// Template literals (backticks)
const fullName2 = `${firstName} ${lastName}`;

// Multi-line strings
const message = `
  Hello ${firstName},
  Welcome to our app!
`;

// In React:
const Greeting = ({ name }) => <h1>{`Welcome, ${name}!`}</h1>;

// ============================================================================
// PART 4: DESTRUCTURING (20 min) - SUPER IMPORTANT FOR REACT
// ============================================================================

// Object Destructuring
const user = {
  name: "John",
  age: 25,
  email: "john@example.com"
};

// Old way
const userName = user.name;
const userAge = user.age;

// Destructuring
const { name: userName2, age: userAge2, email } = user;

// With default values
const { city = "Unknown" } = user;

// REACT PROPS - this is how you receive props:
const UserCard = ({ name, age, email }) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
    </div>
  );
};

// Array Destructuring
const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
console.log(first); // "red"

// Skip elements
const [primary, , tertiary] = colors;
console.log(tertiary); // "blue"

// REACT useState hook uses array destructuring:
// const [count, setCount] = useState(0);

// ============================================================================
// PART 5: SPREAD OPERATOR (...) (15 min) - ESSENTIAL FOR REACT STATE
// ============================================================================

// Array spread
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]

// Copy array
const originalArray = [1, 2, 3];
const copiedArray = [...originalArray];

// Object spread
const person = { name: "John", age: 25 };
const employee = { ...person, job: "Developer" };
// { name: "John", age: 25, job: "Developer" }

// Update object properties (REACT STATE PATTERN)
const updatedPerson = { ...person, age: 26 };
// { name: "John", age: 26 }

// REACT STATE UPDATE EXAMPLE:
const updateState = () => {
  // Don't do: state.name = "Jane" (mutates state)
  // Do this:
  setState(prevState => ({
    ...prevState,
    name: "Jane"
  }));
};

// ============================================================================
// PART 6: ARRAY METHODS (40 min) - CRITICAL FOR REACT RENDERING
// ============================================================================

const numbers = [1, 2, 3, 4, 5];

// .map() - Transform each element (MOST USED IN REACT)
const doubled = numbers.map(num => num * 2);
// [2, 4, 6, 8, 10]

// REACT EXAMPLE - Rendering lists:
const TodoList = ({ todos }) => {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
};

// .filter() - Keep elements that match condition
const evenNumbers = numbers.filter(num => num % 2 === 0);
// [2, 4]

// REACT EXAMPLE - Conditional rendering:
const ActiveUsers = ({ users }) => {
  const activeUsers = users.filter(user => user.isActive);
  return (
    <div>
      {activeUsers.map(user => <UserCard key={user.id} {...user} />)}
    </div>
  );
};

// .find() - Find first element that matches
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
  { id: 3, name: "Bob" }
];
const jane = users.find(user => user.name === "Jane");
// { id: 2, name: "Jane" }

// .reduce() - Reduce array to single value
const sum = numbers.reduce((total, num) => total + num, 0);
// 15

// .some() - Check if at least one element matches
const hasEven = numbers.some(num => num % 2 === 0);
// true

// .every() - Check if all elements match
const allPositive = numbers.every(num => num > 0);
// true

// .includes() - Check if array contains value
const hasThree = numbers.includes(3);
// true

// Chaining methods
const result = numbers
  .filter(num => num > 2)
  .map(num => num * 2)
  .reduce((sum, num) => sum + num, 0);

// ============================================================================
// PART 7: TERNARY OPERATOR (10 min) - FOR CONDITIONAL RENDERING
// ============================================================================

const age2 = 20;

// if/else
let message2;
if (age2 >= 18) {
  message2 = "Adult";
} else {
  message2 = "Minor";
}

// Ternary (condition ? ifTrue : ifFalse)
const message3 = age2 >= 18 ? "Adult" : "Minor";

// REACT EXAMPLE:
const UserStatus = ({ isLoggedIn }) => {
  return (
    <div>
      {isLoggedIn ? (
        <h1>Welcome back!</h1>
      ) : (
        <h1>Please log in</h1>
      )}
    </div>
  );
};

// Nested ternary (use sparingly)
const status = age2 < 13 ? "child" : age2 < 18 ? "teen" : "adult";

// ============================================================================
// PART 8: LOGICAL OPERATORS (10 min) - && and ||
// ============================================================================

// && (AND) - Renders right side if left is truthy
const showTitle = true;
const title = showTitle && <h1>Title</h1>; // <h1>Title</h1>

// REACT EXAMPLE:
const ConditionalComponent = ({ show, message }) => {
  return (
    <div>
      {show && <p>{message}</p>}
    </div>
  );
};

// || (OR) - Default values
const username = null || "Guest"; // "Guest"
const displayName = user.name || "Anonymous";

// Nullish coalescing ?? (only null or undefined)
const count = 0;
const value1 = count || 10; // 10 (0 is falsy)
const value2 = count ?? 10; // 0 (only null/undefined trigger ??)

// ============================================================================
// PART 9: OBJECT SHORTHAND & METHODS (15 min)
// ============================================================================

const name3 = "John";
const age3 = 25;

// Old way
const person3 = {
  name: name3,
  age: age3
};

// Shorthand (if variable name matches property name)
const person4 = { name3, age3 };

// Method shorthand
const obj = {
  // Old way
  sayHello: function() {
    return "Hello";
  },
  // New way
  sayHi() {
    return "Hi";
  }
};

// Computed property names
const key = "email";
const user3 = {
  name: "John",
  [key]: "john@example.com" // property name from variable
};

// ============================================================================
// PART 10: ASYNC/AWAIT & PROMISES (30 min) - FOR API CALLS IN REACT
// ============================================================================

// Promise
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data loaded");
    }, 1000);
  });
};

// .then() and .catch()
fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));

// async/await (cleaner syntax)
const loadData = async () => {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};

// REACT EXAMPLE - Fetching data:
const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://api.example.com/users');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};

// ============================================================================
// PART 11: MODULES - IMPORT/EXPORT (10 min)
// ============================================================================

// Named exports (multiple per file)
// file: utils.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

// Import named exports
// import { add, subtract } from './utils';

// Default export (one per file)
// file: Button.js
// const Button = () => <button>Click me</button>;
// export default Button;

// Import default export
// import Button from './Button';
// import MyButton from './Button'; // can rename

// Mix
// import Button, { add, subtract } from './utils';

// ============================================================================
// PART 12: OPTIONAL CHAINING & NULLISH COALESCING (10 min)
// ============================================================================

const user4 = {
  name: "John",
  address: {
    city: "New York"
  }
};

// Without optional chaining
const zipCode1 = user4.address && user4.address.zipCode;

// With optional chaining (?.)
const zipCode2 = user4.address?.zipCode; // undefined (no error)

// Deep nesting
const street = user4.address?.street?.name; // undefined

// With arrays
const firstUser = users?.[0];

// With functions
const result2 = someObject.method?.();

// REACT EXAMPLE:
const UserProfile = ({ user }) => {
  return (
    <div>
      <h1>{user?.name ?? 'Anonymous'}</h1>
      <p>{user?.address?.city ?? 'Unknown location'}</p>
    </div>
  );
};

// ============================================================================
// PART 13: THIS KEYWORD & CONTEXT (15 min)
// ============================================================================

// Arrow functions DON'T have their own 'this'
// Regular functions DO have their own 'this'

const obj2 = {
  name: "Object",
  regularFunction: function() {
    console.log(this.name); // "Object"
  },
  arrowFunction: () => {
    console.log(this.name); // undefined (inherits parent scope)
  }
};

// In React, arrow functions are preferred to avoid 'this' binding issues:
class OldReactComponent extends React.Component {
  // Don't need to bind with arrow functions
  handleClick = () => {
    this.setState({ clicked: true });
  };

  render() {
    return <button onClick={this.handleClick}>Click</button>;
  }
}

// Modern React uses functional components (no 'this' issues):
const ModernComponent = () => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  return <button onClick={handleClick}>Click</button>;
};

// ============================================================================
// QUICK REFERENCE: MOST USED PATTERNS IN REACT
// ============================================================================

// 1. Component with props
const Card = ({ title, content, onClose }) => {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{content}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

// 2. List rendering
const ItemList = ({ items }) => {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
};

// 3. Conditional rendering
const StatusMessage = ({ isSuccess }) => {
  return (
    <div>
      {isSuccess ? (
        <p className="success">Success!</p>
      ) : (
        <p className="error">Failed</p>
      )}
    </div>
  );
};

// 4. Event handlers
const Form = () => {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={value} onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  );
};

// 5. Spread props
const UserCard2 = (props) => {
  return <Card {...props} />;
};

// Or with specific props
const UserCard3 = ({ userId, ...otherProps }) => {
  return <Card {...otherProps} id={userId} />;
};

// 6. Array filtering in render
const FilteredList = ({ items, filter }) => {
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul>
      {filteredItems.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
};

// 7. Object state updates
const ProfileEditor = () => {
  const [profile, setProfile] = useState({
    name: 'John',
    age: 25,
    email: 'john@example.com'
  });

  const updateName = (newName) => {
    setProfile(prev => ({
      ...prev,
      name: newName
    }));
  };

  return <div>...</div>;
};

// 8. Array state updates
const TodoApp = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    setTodos(prev => [...prev, { id: Date.now(), text }]);
  };

  const removeTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const updateTodo = (id, newText) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  return <div>...</div>;
};

// ============================================================================
// COMMON MISTAKES TO AVOID
// ============================================================================

// 1. Mutating state directly
// ❌ DON'T
const [items, setItems] = useState([1, 2, 3]);
items.push(4); // WRONG - mutates state
setItems(items); // Won't trigger re-render

// ✅ DO
setItems([...items, 4]); // Creates new array

// 2. Not using key in lists
// ❌ DON'T
items.map(item => <div>{item}</div>)

// ✅ DO
items.map(item => <div key={item.id}>{item}</div>)

// 3. Using index as key (if list can change)
// ❌ AVOID (unless list never changes)
items.map((item, index) => <div key={index}>{item}</div>)

// ✅ DO
items.map(item => <div key={item.id}>{item}</div>)

// 4. Not preventing default on form submit
// ❌ DON'T
const handleSubmit = () => {
  // Page will reload!
}

// ✅ DO
const handleSubmit = (e) => {
  e.preventDefault();
  // Handle submission
}

// 5. Forgetting dependencies in useEffect
// ❌ DON'T
useEffect(() => {
  fetchData(userId); // userId not in dependencies
}, []);

// ✅ DO
useEffect(() => {
  fetchData(userId);
}, [userId]);

console.log("JavaScript Fundamentals Guide Loaded!");
console.log("Practice these concepts and you'll be ready for React!");
