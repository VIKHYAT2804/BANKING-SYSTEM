const Login = ({
  onLogin,
  onSwitchToSignup,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
}) => {
  const styles = {
    container: {
      maxWidth: "28rem",
      margin: "3rem auto",
      padding: "0 1rem",
    },
    card: {
      backgroundColor: "rgba(23, 37, 84, 0.5)",
      backdropFilter: "blur(10px)",
      border: "1px solid #3b82f6",
      borderRadius: "1rem",
      padding: "2rem",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)",
    },
    title: {
      fontSize: "1.875rem",
      fontWeight: "bold",
      marginBottom: "1.5rem",
      textAlign: "center",
      color: "white",
    },
    formGroup: {
      marginBottom: "1rem",
    },
    label: {
      display: "block",
      fontSize: "0.875rem",
      fontWeight: "500",
      marginBottom: "0.5rem",
      color: "white",
    },
    input: {
      width: "100%",
      padding: "0.75rem 1rem",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      border: "1px solid #3b82f6",
      borderRadius: "0.5rem",
      color: "white",
      fontSize: "1rem",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#2563eb",
      color: "white",
      border: "none",
      borderRadius: "0.5rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "background-color 0.3s",
      marginTop: "1rem",
    },
    secondaryBtn: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#374151",
      color: "white",
      border: "none",
      borderRadius: "0.5rem",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "1rem",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <div style={styles.formGroup}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && onLogin()}
            style={styles.input}
            placeholder="your@email.com"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && onLogin()}
            style={styles.input}
            placeholder="••••••••"
          />
        </div>

        <button
          style={styles.button}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
          onClick={onLogin}
        >
          Login
        </button>

        <button
          style={styles.secondaryBtn}
          onClick={onSwitchToSignup}
        >
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Login;
