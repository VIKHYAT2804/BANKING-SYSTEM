import { ArrowUpCircle, ArrowDownCircle, Plus, Send, History, User } from "lucide-react";

const Dashboard = ({ currentUser, transactions, onNavigate }) => {
  const userTransactions = transactions.filter(t => t.userId === currentUser.id);

  const styles = {
    container: { padding: "1.5rem 1rem" },
    balanceCard: {
      background: "linear-gradient(to bottom right, #2563eb, #1e40af)",
      borderRadius: "1rem",
      padding: "2rem",
      marginBottom: "1.5rem",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)",
    },
    welcomeText: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      color: "#bfdbfe",
      marginBottom: "0.5rem",
    },
    userName: {
      fontSize: "1.875rem",
      color: "white",
      fontWeight: "bold",
      marginBottom: "1rem",
    },
    accountInfo: { fontSize: "0.875rem", color: "#bfdbfe" },
    balanceLabel: { color: "#bfdbfe", fontSize: "0.875rem", marginTop: "1rem" },
    balance: { fontSize: "3rem", fontWeight: "bold", color: "white" },
    actionGrid: {
      display: "grid",
      gap: "1rem",
      gridTemplateColumns: "repeat(3, 1fr)",
      marginBottom: "1.5rem",
    },
    actionButton: {
      backgroundColor: "rgba(23, 37, 84, 0.5)",
      border: "1px solid #3b82f6",
      borderRadius: "0.75rem",
      padding: "1.5rem",
      display: "flex",
      cursor: "pointer",
      alignItems: "center",
      gap: "1rem",
      transition: "background-color 0.3s",
      color: "white",
    },
    actionText: {},
    transactionsCard: {
      backgroundColor: "rgba(23, 37, 84, 0.5)",
      padding: "1.5rem",
      borderRadius: "1rem",
      border: "1px solid #3b82f6",
    },
    transactionsTitle: {
      fontSize: "1.25rem",
      marginBottom: "1rem",
      color: "white",
      fontWeight: "bold",
    },
    transactionItem: {
      display: "flex",
      justifyContent: "space-between",
      padding: "1rem",
      backgroundColor: "rgba(0,0,0,0.3)",
      marginBottom: "0.75rem",
      borderRadius: "0.5rem",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.balanceCard}>
        <div style={styles.welcomeText}>
          <User size={24} />
          <p>Welcome back,</p>
        </div>

        <h2 style={styles.userName}>{currentUser.name}</h2>
        <p style={styles.accountInfo}>Account Number: {currentUser.accountNumber}</p>
        <p style={styles.accountInfo}>{currentUser.email}</p>

        <p style={styles.balanceLabel}>Current Balance</p>
        <p style={styles.balance}>${currentUser.balance.toFixed(2)}</p>
      </div>

      <div style={styles.actionGrid}>
        <button
          style={styles.actionButton}
          onClick={() => onNavigate("addMoney")}
        >
          <Plus size={32} color="#60a5fa" />
          <div>
            <p>Add Money</p>
            <p style={{ fontSize: "0.875rem", color: "#9ca3af" }}>
              Top up your account
            </p>
          </div>
        </button>

        <button
          style={styles.actionButton}
          onClick={() => onNavigate("sendMoney")}
        >
          <Send size={32} color="#60a5fa" />
          <div>
            <p>Send Money</p>
            <p style={{ fontSize: "0.875rem", color: "#9ca3af" }}>
              Transfer to others
            </p>
          </div>
        </button>

        <button
          style={styles.actionButton}
          onClick={() => onNavigate("history")}
        >
          <History size={32} color="#60a5fa" />
          <div>
            <p>History</p>
            <p style={{ fontSize: "0.875rem", color: "#9ca3af" }}>
              View transactions
            </p>
          </div>
        </button>
      </div>

      <div style={styles.transactionsCard}>
        <h3 style={styles.transactionsTitle}>Recent Transactions</h3>

        {userTransactions.length === 0 ? (
          <p style={{ textAlign: "center", color: "#9ca3af" }}>
            No transactions yet
          </p>
        ) : (
          userTransactions.slice(0, 5).map(t => (
            <div key={t.id} style={styles.transactionItem}>
              <div style={{ display: "flex", gap: "1rem" }}>
                {t.type === "credit" ? (
                  <ArrowDownCircle size={24} color="#4ade80" />
                ) : (
                  <ArrowUpCircle size={24} color="#f87171" />
                )}
                <div>
                  <p>{t.description}</p>
                  <p style={{ fontSize: "0.875rem", color: "#9ca3af" }}>
                    {new Date(t.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <p style={{ fontWeight: "bold" }}>
                {t.type === "credit" ? "+" : "-"}${t.amount.toFixed(2)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
