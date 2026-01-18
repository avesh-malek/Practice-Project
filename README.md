# Basic Practice – Post Management Web App

This is a **basic practice web project** built to understand **core React concepts** by creating a simple post system.

The goal of this project is **learning**, not design or production usage.

---

## 📌 What this project is about

This project demonstrates how to:

- Fetch posts from an API
- Add local posts
- Delete posts
- Manage global state using Context + useReducer
- Handle async effects using useEffect
- Understand data shapes (array vs object)
- Handle React StrictMode behavior
- Prevent duplicate server data
- Maintain stable keys for rendering

---

## 🧠 Concepts Practiced

### 1. React Hooks
- `useState`
- `useEffect`
- `useContext`
- `useReducer`
- `useCallback`

---

### 2. Global State Management
- Used **React Context** to share post data across components
- Used **useReducer** for predictable state updates

---

### 3. API Data Handling
- Fetched posts from:

This avoids:
- Duplicate rendering
- Key conflicts
- StrictMode double-fetch issues

---

### 4. React StrictMode Learning
- Learned that **useEffect runs twice in development**
- Implemented `AbortController` to cancel unnecessary fetches
- Ensured server posts replace only server posts
- Local posts remain untouched

---

### 5. Data Shape Understanding (Very Important)

This project helped understand:
- ❌ Object ≠ Array
- ❌ `{...array}` is invalid
- ✅ `[...array]` spreads items
- ✅ `[object]` wraps object into array

---

### 6. Conditional Rendering
- Spinner shown while fetching
- Empty message shown only when:
- Not fetching
- No posts exist

---


---

## 🔑 Key Learning Outcomes

- State shape matters more than logic
- Reducers should normalize data
- Keys must be stable and unique
- Side effects must be cleaned up
- Local and server data must be separated
- StrictMode does NOT mean your code is broken

---

## 🚀 Why this project exists

This project exists purely to:
- Practice React fundamentals deeply
- Understand **why things break**
- Learn how professionals structure state
- Build confidence before moving to advanced apps

---

## 🛠️ Tech Stack

- React (Vite)
- JavaScript (ES6+)
- Context API
- DummyJSON API

---

## 📝 Note

This is a **learning project**, not optimized for production.
The focus is **understanding concepts**, not UI perfection.

---

## 👨‍💻 Author

**Avesh Malek**  
Learning React step by step 🚀
