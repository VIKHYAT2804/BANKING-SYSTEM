import { ArrowUpCircle, ArrowDownCircle } from "lucide-react";

const TransactionHistory = ({ transactions, currentUser, onBack }) => {
  const userTransactions = transactions.filter(t => t.userId === currentUser.id);

  const styles = {
    container: {
      maxWidth: "48rem",
      margin: "3rem auto",
      padding: "0 1rem",
    },
    card: {
      backgroundColor: "rgba(23, 37, 84, 0.5)",
      padding: "2rem",
      borderRadius: "1rem",
      border: "1px solid #3b82f6",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)",
    },
    title: {
      fontSize: "1.875rem",
      fontWeight: "bold",
      marginBottom: "1.5rem",
      color: "white",
    },
    noTransactions: {
      textAlign: "center",
      color: "#9ca3af",
      padding: "2rem 0",
    },
    transactionItem: {
      backgroundColor: "rgba(0,0,0,0.3)",
      padding: "1.25rem",
      borderRadius: "0.5rem",
      marginBottom: "0.75rem",
      transition: "0.3s",
    },
    transactionInner: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    button: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#374151",
      border: "none",
      borderRadius: "0.5rem",
      marginTop: "1.5rem",
      cursor: "pointer",
      color: "white",
      fontWeight: "600",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Transaction History</h2>

        {userTransactions.length === 0 ? (
          <p style={styles.noTransactions}>No transactions yet</p>
        ) : (
          userTransactions.map(t => (
            <div
              key={t.id}
              style={styles.transactionItem}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.4)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.3)")
              }
            >
              <div style={styles.transactionInner}>
                <div style={{ display: "flex", gap: "1rem" }}>
                  {t.type === "credit" ? (
                    <ArrowDownCircle size={32} color="#4ade80" />
                  ) : (
                    <ArrowUpCircle size={32} color="#f87171" />
                  )}

                  <div>
                    <p style={{ fontSize: "1.125rem", fontWeight: "600" }}>
                      {t.description}
                    </p>
                    <p style={{ color: "#9ca3af", fontSize: "0.875rem" }}>
                      {new Date(t.date).toLocaleString()}
                    </p>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    color: t.type === "credit" ? "#4ade80" : "#f87171",
                  }}
                >
                  {t.type === "credit" ? "+" : "-"}${t.amount.toFixed(2)}
                </p>
              </div>
            </div>
          ))
        )}

        <button style={styles.button} onClick={onBack}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default TransactionHistory;
