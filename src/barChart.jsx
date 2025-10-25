import React, { useState } from "react";

export const BarChart = ({
  data,
  xScale,
  yScale,
  height,
  margin,
  selectedMonth,
  onHover,
}) => {
  const [hoveredMonth, setHoveredMonth] = useState(null); // ✅ track hover
  const baselineY = yScale(0);
  const chartHeight = height - margin.top - margin.bottom;

  return (
    <>
      {data.map((d) => {
  const barX = xScale(d.month);
  const finalY = yScale(d.count);
  const finalHeight = chartHeight - finalY;

  // ✅ Determine selected and hovered state
  const isSelected = d.month === selectedMonth;
  const isHovered = d.month === hoveredMonth;

  // ✅ Color logic — hovered bar takes same color as selected
  let barColor;

if (isSelected) {
  barColor = "#8d68e2";   // selected (bright purple)
} else if (isHovered) {
  barColor = "#5d4394";   // hovered (softer purple)
} else {
  barColor = "#362C4A";   // default (dim purple)
}

  // ✅ Opacity logic — fade out other bars when hovering
  const opacity =
    hoveredMonth && !isHovered && !isSelected ? 0.4 : 1;

  return (
    <rect
      key={d.month}
      x={barX}
      y={baselineY}
      height={0}
      width={xScale.bandwidth()}
      fill={barColor}
      opacity={opacity}
      onMouseEnter={() => {
        setHoveredMonth(d.month);
        onHover({
          xPos: barX + xScale.bandwidth() / 2,
          yPos: finalY - 5,
          name: d.count.toLocaleString(),
        });
      }}
      onMouseLeave={() => {
        setHoveredMonth(null);
        onHover(null);
      }}
    >
      {/* grow the bar UP by increasing height */}
      <animate
        attributeName="height"
        from="0"
        to={finalHeight}
        dur="0.65s"
        fill="freeze"
        begin="0.65s"
      />
      {/* at the same time, slide the top of the bar upward */}
      <animate
        attributeName="y"
        from={baselineY}
        to={finalY}
        dur="0.65s"
        fill="freeze"
        begin="0.65s"
      />
    </rect>
  );
})}
    </>
  );
};
