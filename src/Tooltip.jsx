export const Tooltip = ({ interactionData }) => {
  if (!interactionData) return null;

  return (
    <div
      className="tooltip"
      style={{
        left: interactionData.xPos,
        top: interactionData.yPos,
        position: "absolute",
        transform: "translate(-50%, -100%)", // centers above the point/bar
      }}
    >
      {interactionData.name}
    </div>
  );
};
