const AddMoney = ({ onAddMoney, onBack, addAmount, setAddAmount }) => {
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
      outline: "none",
      color: "white",
    },
    button: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#2563eb",
      border: "none",
      color: "white",
      fontWeight: "600",
      borderRadius: "0.5rem",
      marginTop: "1rem",
      cursor: "pointer",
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
        <h2 style={styles.title}>Add Money</h2>

        <div style={styles.formGroup}>
          <label style={styles.label}>Amount</label>
          <input
            type="number"
            step="0.01"
            value={addAmount}
            onChange={(e) => setAddAmount(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && onAddMoney()}
            style={styles.input}
            placeholder="0.00"
          />
        </div>

        <button
          style={styles.button}
          onClick={onAddMoney}
        >
          Add Money
        </button>

        <button
          style={styles.secondaryBtn}
          onClick={onBack}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default AddMoney;
