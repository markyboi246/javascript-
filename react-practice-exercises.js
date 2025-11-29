// ============================================================================
// REACT PRACTICE EXERCISES - BUILD THESE TO MASTER JS IN REACT
// ============================================================================

// ============================================================================
// EXERCISE 1: Simple Counter (15 min)
// Practice: useState, event handlers, arrow functions
// ============================================================================

/*
Build a counter with:
- Display current count
- Increment button (+1)
- Decrement button (-1)
- Reset button (back to 0)

const Counter = () => {
  // Your code here
};
*/

// SOLUTION:
const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

// ============================================================================
// EXERCISE 2: Todo List (30 min)
// Practice: arrays, map, filter, spread operator, state updates
// ============================================================================

/*
Build a todo list with:
- Input to add new todos
- List of todos
- Delete button for each todo
- Toggle complete/incomplete

const TodoList = () => {
  // Your code here
};
*/

// SOLUTION:
const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div>
      <form onSubmit={addTodo}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add todo"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============================================================================
// EXERCISE 3: User Card List (20 min)
// Practice: props, destructuring, map, conditional rendering
// ============================================================================

/*
Display a list of user cards with:
- Name, email, age
- Show "Premium" badge if user.isPremium is true
- Different background color for premium users

const users = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 25, isPremium: true },
  { id: 2, name: "Jane Smith", email: "jane@example.com", age: 30, isPremium: false },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", age: 35, isPremium: true }
];

const UserCard = ({ name, email, age, isPremium }) => {
  // Your code here
};

const UserList = ({ users }) => {
  // Your code here
};
*/

// SOLUTION:
const UserCard = ({ name, email, age, isPremium }) => {
  return (
    <div style={{
      backgroundColor: isPremium ? '#ffd700' : '#f0f0f0',
      padding: '20px',
      margin: '10px',
      borderRadius: '8px'
    }}>
      <h2>{name} {isPremium && <span>⭐ Premium</span>}</h2>
      <p>Email: {email}</p>
      <p>Age: {age}</p>
    </div>
  );
};

const UserList = ({ users }) => {
  return (
    <div>
      {users.map(user => (
        <UserCard key={user.id} {...user} />
      ))}
    </div>
  );
};

// ============================================================================
// EXERCISE 4: Search Filter (25 min)
// Practice: filter, includes, toLowerCase, controlled inputs
// ============================================================================

/*
Build a searchable product list:
- Input field to search
- Filter products by name as user types
- Display count of results

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 },
  { id: 4, name: "Monitor", price: 300 }
];

const ProductSearch = ({ products }) => {
  // Your code here
};
*/

// SOLUTION:
const ProductSearch = ({ products }) => {
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Found {filteredProducts.length} products</p>
      <ul>
        {filteredProducts.map(product => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============================================================================
// EXERCISE 5: Form Validation (30 min)
// Practice: object state, multiple inputs, validation, conditional rendering
// ============================================================================

/*
Build a registration form with:
- Name, email, password fields
- Validation rules:
  - Name must be at least 3 characters
  - Email must contain @
  - Password must be at least 6 characters
- Show error messages
- Disable submit if validation fails

const RegistrationForm = () => {
  // Your code here
};
*/

// SOLUTION:
const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (formData.name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.email.includes('@')) {
      newErrors.email = 'Email must contain @';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form submitted:', formData);
      // Reset form
      setFormData({ name: '', email: '', password: '' });
      setErrors({});
    }
  };

  const isValid = formData.name.length >= 3 &&
                  formData.email.includes('@') &&
                  formData.password.length >= 6;

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
      </div>

      <div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
      </div>

      <button type="submit" disabled={!isValid}>
        Register
      </button>
    </form>
  );
};

// ============================================================================
// EXERCISE 6: Data Fetching (30 min)
// Practice: async/await, useEffect, loading states, error handling
// ============================================================================

/*
Fetch and display posts from API:
- Show loading state while fetching
- Display posts in a list
- Handle errors
- Use this API: https://jsonplaceholder.typicode.com/posts

const PostList = () => {
  // Your code here
};
*/

// SOLUTION:
const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        const data = await response.json();
        setPosts(data.slice(0, 10)); // Get first 10 posts
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============================================================================
// EXERCISE 7: Shopping Cart (40 min)
// Practice: complex state, reduce, map, find, spread operator
// ============================================================================

/*
Build a shopping cart with:
- List of products with "Add to Cart" button
- Cart showing items, quantities, and total price
- Increment/decrement quantity
- Remove from cart

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 }
];

const ShoppingCart = () => {
  // Your code here
};
*/

// SOLUTION:
const ShoppingCart = () => {
  const products = [
    { id: 1, name: "Laptop", price: 999 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 75 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div>
      <h2>Products</h2>
      <div>
        {products.map(product => (
          <div key={product.id}>
            <span>{product.name} - ${product.price}</span>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item.id}>
                {item.name} - ${item.price} x {item.quantity}
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <h3>Total: ${total}</h3>
        </>
      )}
    </div>
  );
};

// ============================================================================
// EXERCISE 8: Tabs Component (20 min)
// Practice: conditional rendering, event handlers, map
// ============================================================================

/*
Build a tabs component:
- Multiple tabs
- Click to switch active tab
- Display content for active tab

const tabs = [
  { id: 1, title: "Home", content: "Welcome to home page" },
  { id: 2, title: "About", content: "About us page" },
  { id: 3, title: "Contact", content: "Contact page" }
];

const Tabs = ({ tabs }) => {
  // Your code here
};
*/

// SOLUTION:
const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const activeContent = tabs.find(tab => tab.id === activeTab)?.content;

  return (
    <div>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 20px',
              backgroundColor: activeTab === tab.id ? '#007bff' : '#e0e0e0',
              color: activeTab === tab.id ? 'white' : 'black',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div style={{ padding: '20px', border: '1px solid #ccc' }}>
        {activeContent}
      </div>
    </div>
  );
};

// ============================================================================
// QUICK CHALLENGES (5-10 min each)
// ============================================================================

// Challenge 1: Double all numbers in an array
const doubleNumbers = (numbers) => numbers.map(n => n * 2);

// Challenge 2: Get only even numbers
const getEvens = (numbers) => numbers.filter(n => n % 2 === 0);

// Challenge 3: Sum all numbers
const sumNumbers = (numbers) => numbers.reduce((sum, n) => sum + n, 0);

// Challenge 4: Find user by id
const findUser = (users, id) => users.find(user => user.id === id);

// Challenge 5: Check if any user is admin
const hasAdmin = (users) => users.some(user => user.role === 'admin');

// Challenge 6: Check if all users are active
const allActive = (users) => users.every(user => user.isActive);

// Challenge 7: Get array of user names
const getUserNames = (users) => users.map(user => user.name);

// Challenge 8: Get users older than 25
const getOlderUsers = (users) => users.filter(user => user.age > 25);

// Challenge 9: Update user name
const updateUserName = (user, newName) => ({ ...user, name: newName });

// Challenge 10: Add item to array without mutation
const addItem = (array, item) => [...array, item];

console.log("Practice Exercises Loaded!");
console.log("Start with Exercise 1 and work your way up!");
