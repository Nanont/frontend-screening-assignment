import LogItem from "./LogItem";

function LogCard(props) {
  const { data } = props;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        rowGap: 4,
      }}
    >
      <div
        style={{
          display: "flex",
          marginBottom: 4,
          fontSize: 16,
          fontWeight: "bold",
        }}
      >
        <span style={{ flex: 1 }}>Passenger Name</span>
        <span style={{ flex: 1 }}>Airport</span>
        <span style={{ flex: 1 }}>Timestamp</span>
        <span style={{ flex: 1 }}>Type</span>
      </div>

      {data.map((item, index) => (
        <LogItem
          key={`${item.passengerName}-${item.airport}-${item.timestamp}-${item.type}-${index}`}
          item={item}
        />
      ))}
    </div>
  );
}

export default LogCard;