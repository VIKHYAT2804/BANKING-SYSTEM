const SendMoney = ({
  onSendMoney,
  onBack,
  currentUser,
  sendEmail,
  setSendEmail,
  sendAmount,
  setSendAmount,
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
      color: "white",
      textAlign: "center",
      fontWeight: "bold",
      marginBottom: "1.5rem",
    },
    formGroup: {
      marginBottom: "1rem",
    },
    label: {
      display: "block",
      color: "white",
      marginBottom: "0.5rem",
      fontSize: "0.875rem",
      fontWeight: "500",
    },
    input: {
      width: "100%",
      padding: "0.75rem 1rem",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      border: "1px solid #3b82f6",
      borderRadius: "0.5rem",
      outline: "none",
      color: "white",
      fontSize: "1rem",
    },
    balanceBox: {
      backgroundColor: "rgba(30, 58, 138, 0.3)",
      borderRadius: "0.5rem",
      padding: "1rem",
      marginBottom: "1rem",
    },
    balanceLabel: { color: "#d1d5db", fontSize: "0.875rem" },
    balanceAmount: {
      color: "white",
      fontSize: "1.5rem",
      fontWeight: "bold",
    },
    button: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#2563eb",
      border: "none",
      borderRadius: "0.5rem",
      marginTop: "1rem",
      cursor: "pointer",
      color: "white",
    },
    secondaryBtn: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#374151",
      border: "none",
      color: "white",
      borderRadius: "0.5rem",
      cursor: "pointer",
      marginTop: "1rem",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Send Money</h2>

        <div style={styles.formGroup}>
          <label style={styles.label}>Receiver Email / Account Number</label>
          <input
            type="text"
            value={sendEmail}
            onChange={(e) => setSendEmail(e.target.value)}
            style={styles.input}
            placeholder="receiver@email.com"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Amount</label>
          <input
            type="number"
            step="0.01"
            value={sendAmount}
            onChange={(e) => setSendAmount(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && onSendMoney()}
            style={styles.input}
            placeholder="0.00"
          />
        </div>

        <div style={styles.balanceBox}>
          <p style={styles.balanceLabel}>Available Balance</p>
          <p style={styles.balanceAmount}>${currentUser.balance.toFixed(2)}</p>
        </div>

        <button style={styles.button} onClick={onSendMoney}>
          Send Money
        </button>

        <button style={styles.secondaryBtn} onClick={onBack}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default SendMoney;
