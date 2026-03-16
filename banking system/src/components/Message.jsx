const Message = ({ message }) => {
  if (!message.text) return null;

  const styles = {
    message: {
      position: "fixed",
      top: "5rem",
      right: "1rem",
      padding: "0.75rem 1.5rem",
      borderRadius: "0.5rem",
      boxShadow: "0 10px 15px rgba(0, 0, 0, 0.3)",
      zIndex: 50,
      backgroundColor: message.type === "success" ? "#16a34a" : "#dc2626",
      color: "white",
    },
  };

  return <div style={styles.message}>{message.text}</div>;
};

export default Message;
