import { LogOut, DollarSign } from "lucide-react";

const Header = ({ currentUser, onLogout }) => {
  const styles = {
    header: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid #3b82f6",
      padding: "1rem 0",
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 1rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    },
    title: {
      fontSize: "1.5rem",
      fontWeight: "bold",
      color: "white",
    },
    logoutBtn: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      padding: "0.5rem 1rem",
      backgroundColor: "#dc2626",
      color: "white",
      border: "none",
      borderRadius: "0.5rem",
      cursor: "pointer",
      transition: "background-color 0.3s",
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.logo}>
          <DollarSign color="#60a5fa" size={32} />
          <h1 style={styles.title}>BlueBank</h1>
        </div>

        {currentUser && (
          <button
            style={styles.logoutBtn}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#b91c1c")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#dc2626")}
            onClick={onLogout}
          >
            <LogOut size={16} />
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
