import { useRef, useEffect, useState } from "react";
import "./App.css";
import { data } from "./data.jsx";
import { scaleLinear, scaleBand, axisLeft, axisBottom, select, max } from "d3";
import { FiBarChart2, FiActivity } from "react-icons/fi";
import { containerStyle, svgWrapperStyle } from "./graphStyle.jsx";
import { FaExclamationTriangle } from "react-icons/fa";
import { BarChart } from "./barChart.jsx";
import { LineChart } from "./LineChart.jsx";
import { MonthFilter } from "./SelectedValue.jsx";
import { Tooltip } from "./Tooltip.jsx"; // importing Tooltip component

// SVG margin and dimensions
const margin = { top: 30, right: -10, bottom: 40, left: 45 }; // margin around the SVG chart area
const width = 500; // SVG total width
const height = 300; // SVG total height

export const Graph = () => {
  // References for D3 axes
  const xAxisRef = useRef(null);
  const yAxisRef = useRef(null);

  // State management
  const [selectedMonth, setSelectedMonth] = useState("January"); // currently selected month
  const [chartType, setChartType] = useState("bar"); // toggle between bar and line chart
  const [hovered, setHovered] = useState(null); // data for tooltip display

  // X and Y scales
  const xScale = scaleBand()
    .domain(data.map((d) => d.month))
    .range([0, width - margin.left - margin.right])
    .padding(0.65);

  const yScale = scaleLinear()
    .domain([0, max(data, (d) => d.count)])
    .range([height - margin.top - margin.bottom, 0]);

  // Render D3 axes
  useEffect(() => {
    const xAxis = axisBottom(xScale)
      .tickFormat((d) => d.slice(0, 3))
      .tickSizeOuter(0);
    const yAxis = axisLeft(yScale).ticks(5).tickSizeOuter(0);

    select(xAxisRef.current).call(xAxis);
    select(yAxisRef.current).call(yAxis);
  }, [xScale, yScale]);

  // Determine alert level
  const selectedData = data.find((d) => d.month === selectedMonth);
  const selectedValue = selectedData ? selectedData.count : 0;

  let alertLevel = "";
  if (selectedValue < 2500) alertLevel = "Stable";
  else if (selectedValue <= 5000) alertLevel = "Moderate";
  else alertLevel = "Critical";

  return (
    <div style={containerStyle}>
      {/* HEADER SECTION */}
      <header className="header-bar">
        <div className="top-section"> {/* houses title and month filter */}
          <h1>Alerts</h1>
          <MonthFilter
            data={data}
            selectedMonth={selectedMonth}
            onChange={setSelectedMonth}
          />
        </div>

        <div className="control-bar"> {/* houses alert count and chart toggle buttons */}
          <h2>
            {selectedValue.toLocaleString()}
            <span className={`alert-level ${alertLevel.toLowerCase()}`}>
              {alertLevel === "Critical" && (
                <FaExclamationTriangle className="alert-icon critical" />
              )}
              {alertLevel === "Moderate" && (
                <FaExclamationTriangle className="alert-icon moderate" />
              )}
              {alertLevel === "Stable" && (
                <FaExclamationTriangle className="alert-icon stable" />
              )}
              {alertLevel}
            </span>
          </h2>

          <div className="chart-toggle">
            <button
              className={`toggle-btn ${chartType === "line" ? "active" : ""}`}
              onClick={() => setChartType("line")}
            >
              <FiActivity size={16} />
            </button>
            <button
              className={`toggle-btn ${chartType === "bar" ? "active" : ""}`}
              onClick={() => setChartType("bar")}
            >
              <FiBarChart2 size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* CHART AREA */}
      <div style={{ ...svgWrapperStyle, position: "relative" }}>
        <div key={chartType}>
          <svg width={width} height={height}>
            <g transform={`translate(${margin.left},${margin.top})`}>
              {chartType === "bar" ? (
                <BarChart
                  data={data}
                  xScale={xScale}
                  yScale={yScale}
                  height={height}
                  margin={margin}
                  selectedMonth={selectedMonth}
                  onHover={setHovered}
                />
              ) : (
                <LineChart
                  data={data}
                  xScale={xScale}
                  yScale={yScale}
                  selectedMonth={selectedMonth}
                  onHover={setHovered}
                />
              )}

              {/* Axes */}
              <g
                ref={xAxisRef}
                className="my-axis"
                transform={`translate(0,${height - margin.top - margin.bottom})`}
              />
              <g ref={yAxisRef} className="y-axis" />
            </g>
          </svg>
        </div>

        {/* Tooltip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: width - margin.left - margin.right,
            height: height - margin.top - margin.bottom,
            pointerEvents: "none",
            marginLeft: margin.left,
            marginTop: margin.top,
          }}
        >
          <Tooltip interactionData={hovered} />
        </div>
      </div>
    </div>
  );
};
