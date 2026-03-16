import { useState, useEffect } from "react";
import Header from "./components/Header";
import Message from "./components/Message";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import AddMoney from "./components/AddMoney";
import SendMoney from "./components/SendMoney";
import TransactionHistory from "./components/TransactionHistory";

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [screen, setScreen] = useState("login");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [addAmount, setAddAmount] = useState("");
  const [sendEmail, setSendEmail] = useState("");
  const [sendAmount, setSendAmount] = useState("");

  const [message, setMessage] = useState({ text: "", type: "" });

  // Load from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const storedTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];
    const storedCurrent = JSON.parse(localStorage.getItem("currentUser"));

    setUsers(storedUsers);
    setTransactions(storedTransactions);
    setCurrentUser(storedCurrent);
    if (storedCurrent) setScreen("dashboard");
  }, []);

  // Helpers
  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const saveAll = (updatedUsers, updatedTransactions, user) => {
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("transactions", JSON.stringify(updatedTransactions));
    localStorage.setItem("currentUser", JSON.stringify(user || null));

    setUsers(updatedUsers);
    setTransactions(updatedTransactions);
    setCurrentUser(user);
  };

  // --- AUTH ---

  const handleSignup = () => {
    if (!signupName || !signupEmail || !signupPassword)
      return showMessage("Fill all fields!", "error");

    if (users.find((u) => u.email === signupEmail))
      return showMessage("Email already registered!", "error");

    const newUser = {
      id: Date.now(),
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      balance: 0,
      accountNumber:
        "AC" + Math.floor(100000 + Math.random() * 900000).toString(),
    };

    const updatedUsers = [...users, newUser];
    saveAll(updatedUsers, transactions, newUser);

    setScreen("dashboard");
    showMessage("Account created!");
  };

  const handleLogin = () => {
    const user = users.find(
      (u) => u.email === loginEmail && u.password === loginPassword
    );

    if (!user) return showMessage("Invalid credentials!", "error");

    saveAll(users, transactions, user);
    setScreen("dashboard");
    showMessage("Welcome back!");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setScreen("login");
    showMessage("Logged out!");
  };

  // --- MONEY ADD ---
  const handleAddMoney = () => {
    const amount = parseFloat(addAmount);
    if (isNaN(amount) || amount <= 0)
      return showMessage("Invalid amount!", "error");

    const updatedUser = { ...currentUser, balance: currentUser.balance + amount };

    const updatedUsers = users.map((u) =>
      u.id === currentUser.id ? updatedUser : u
    );

    const newTransaction = {
      id: Date.now(),
      userId: currentUser.id,
      type: "credit",
      amount,
      description: "Amount Added",
      date: new Date(),
    };

    const updatedTransactions = [newTransaction, ...transactions];

    saveAll(updatedUsers, updatedTransactions, updatedUser);

    setAddAmount("");
    setScreen("dashboard");
    showMessage("Money added!");
  };

  // --- SEND MONEY ---
  const handleSendMoney = () => {
    const amount = parseFloat(sendAmount);
    if (!sendEmail || isNaN(amount) || amount <= 0)
      return showMessage("Enter valid details!", "error");

    if (amount > currentUser.balance)
      return showMessage("Insufficient balance!", "error");

    const receiver = users.find(
      (u) =>
        u.email === sendEmail ||
        u.accountNumber === sendEmail
    );

    if (!receiver) return showMessage("Receiver not found!", "error");

    if (receiver.id === currentUser.id)
      return showMessage("You cannot send money to yourself!", "error");

    const updatedUsers = users.map((u) => {
      if (u.id === currentUser.id)
        return { ...u, balance: u.balance - amount };
      if (u.id === receiver.id)
        return { ...u, balance: u.balance + amount };
      return u;
    });

    const updatedCurrentUser = {
      ...currentUser,
      balance: currentUser.balance - amount,
    };

    const newTransactions = [
      {
        id: Date.now(),
        userId: currentUser.id,
        type: "debit",
        amount,
        description: `Sent to ${receiver.name}`,
        date: new Date(),
      },
      {
        id: Date.now() + 1,
        userId: receiver.id,
        type: "credit",
        amount,
        description: `Received from ${currentUser.name}`,
        date: new Date(),
      },
    ];

    const updatedTransactions = [...newTransactions, ...transactions];

    saveAll(updatedUsers, updatedTransactions, updatedCurrentUser);

    setSendEmail("");
    setSendAmount("");
    setScreen("dashboard");
    showMessage("Money sent!");
  };

  return (
    <div>
      <Header currentUser={currentUser} onLogout={handleLogout} />
      <Message message={message} />

      {!currentUser && screen === "login" && (
        <Login
          onLogin={handleLogin}
          onSwitchToSignup={() => setScreen("signup")}
          loginEmail={loginEmail}
          setLoginEmail={setLoginEmail}
          loginPassword={loginPassword}
          setLoginPassword={setLoginPassword}
        />
      )}

      {!currentUser && screen === "signup" && (
        <Signup
          onSignup={handleSignup}
          onSwitchToLogin={() => setScreen("login")}
          signupName={signupName}
          setSignupName={setSignupName}
          signupEmail={signupEmail}
          setSignupEmail={setSignupEmail}
          signupPassword={signupPassword}
          setSignupPassword={setSignupPassword}
        />
      )}

      {currentUser && screen === "dashboard" && (
        <Dashboard
          currentUser={currentUser}
          transactions={transactions}
          onNavigate={setScreen}
        />
      )}

      {currentUser && screen === "addMoney" && (
        <AddMoney
          onAddMoney={handleAddMoney}
          onBack={() => setScreen("dashboard")}
          addAmount={addAmount}
          setAddAmount={setAddAmount}
        />
      )}

      {currentUser && screen === "sendMoney" && (
        <SendMoney
          onSendMoney={handleSendMoney}
          onBack={() => setScreen("dashboard")}
          currentUser={currentUser}
          sendEmail={sendEmail}
          setSendEmail={setSendEmail}
          sendAmount={sendAmount}
          setSendAmount={setSendAmount}
        />
      )}

      {currentUser && screen === "history" && (
        <TransactionHistory
          transactions={transactions}
          currentUser={currentUser}
          onBack={() => setScreen("dashboard")}
        />
      )}
    </div>
  );
};

export default App;
