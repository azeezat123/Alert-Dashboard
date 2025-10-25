import { useEffect, useRef, useState } from "react";
import { axisLeft, select, line, curveCatmullRom } from "d3";

export const LineChart = ({ data, xScale, yScale, selectedMonth, onHover }) => {
  const gridRef = useRef(null);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // ✅ Draw horizontal dashed gridlines
  useEffect(() => {
    const grid = axisLeft(yScale)
      .tickSize(-xScale.range()[1])
      .tickFormat("")
      .ticks(5);

    select(gridRef.current)
      .call(grid)
      .selectAll("line")
      .attr("stroke", "#444")
      .attr("stroke-opacity", 0.3)
      .attr("stroke-dasharray", "4 4");

    select(gridRef.current).select(".domain").remove();
  }, [xScale, yScale]);

  // ✅ Create the line path
  const lineGenerator = line()
    .x((d) => xScale(d.month) + xScale.bandwidth() / 2)
    .y((d) => yScale(d.count))
    .curve(curveCatmullRom.alpha(0.5));
  const pathData = lineGenerator(data);

  // ✅ Find position of selected month marker
  const selectedData = data.find((d) => d.month === selectedMonth);
  const selectedX = selectedData
    ? xScale(selectedData.month) + xScale.bandwidth() / 2
    : 0;
  const selectedY = selectedData ? yScale(selectedData.count) : 0;

  return (
    <>
      <g ref={gridRef} />

      {/* 🔹 Gradient definition */}
      <defs>
        <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8d68e2" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#8d68e2" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* 🔹 Shaded area under line with fade animation */}
      <path
        d={`${pathData} L${xScale.range()[1]},${yScale(
          0
        )} L${xScale.range()[0]},${yScale(0)} Z`}
        fill="url(#blueGradient)"
        opacity="0"
        style={{
          animation: "fadeArea 2s ease forwards",
          animationDelay: "0.8s",
        }}
      />

      {/* 🔹 Animated line path */}
      <path
        d={pathData}
        fill="none"
        stroke="#473471"
        strokeWidth="2"
        style={{
          strokeDasharray: 1000,
          strokeDashoffset: 1000,
          animation: "drawLine 2s ease forwards",
        }}
      />

      {/* 🔹 Hover points for tooltip */}
      {data.map((d, i) => {
        const cx = xScale(d.month) + xScale.bandwidth() / 2;
        const cy = yScale(d.count);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={8}
            fill="transparent"
            onMouseEnter={() => {
              setHoveredPoint({ cx, cy });
              onHover({
                xPos: cx + xScale.bandwidth() / 2,
                yPos: cy - 10,
                name: d.count.toLocaleString(),
              });
            }}
            onMouseLeave={() => {
              setHoveredPoint(null);
              onHover(null);
            }}
          />
        );
      })}

      {/* 🔹 Hover marker */}
      {hoveredPoint && (
        <circle
          cx={hoveredPoint.cx}
          cy={hoveredPoint.cy}
          r={4}
          fill="#8d68e2"
          opacity={0.8}
          pointerEvents="none"
        />
      )}

      {/* 🔹 Selected month marker */}
      {selectedData && (
        <g>
          <circle
            cx={selectedX}
            cy={selectedY}
            r={7}
            fill="#8d68e2"
            opacity={0.9}
          />
          <circle cx={selectedX} cy={selectedY} r={4.5} />
          <circle cx={selectedX} cy={selectedY} r={2.5} fill="#fff" />
        </g>
      )}
    </>
  );
};
