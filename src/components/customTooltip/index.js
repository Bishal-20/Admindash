const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value } = payload[0].payload;

    return (
      <div
        style={{
          background: "rgba(0,0,0,0.7)",
          padding: "6px 8px",
          borderRadius: "6px",
          color: "#fff",
          fontSize: "12px",
          lineHeight: "1.2",
        }}
      >
        <div style={{ fontSize: "10px", opacity: 0.8 }}>{name}</div>
        <div style={{ fontWeight: "bold" }}>{value}</div>
      </div>
    );
  }

  return null;
};

export default CustomTooltip;