import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./styles.css";
import { salesData } from "./salesData";

cdexport default function App() {
  // KPI metrics to display
  const metrics = [
    { title: "Number Of Sales", value: "568", change: "0.7%" },
    { title: "New Revenue", value: "$12,897", change: "0.43%" },
    { title: "Total Cost", value: "$11,234", change: "1.44%" },
    { title: "Profit Per Sale", value: "$789", change: "0.9%" },
  ];

  return (
    <div className="app-container">
      <h1>Dashlead ⭐</h1>

      {/* Metric Cards */}
      <div className="metrics-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className="metric-card">
            <h2>{metric.title}</h2>
            <p className="value">{metric.value}</p>
            <p className="change">Last Month: {metric.change}</p>
          </div>
        ))}
      </div>

      {/* Monthly Profits Highlight */}
      <div className="monthly-profit">
        <h3>Monthly Profits</h3>
        <p className="profit-value">$22,534</p>
        <p className="profit-change">This month: 75% (Last month: 50%)</p>
      </div>

      {/* Sales Win/Lost Chart */}
      <div className="chart-container">
        <h3>Overview of Sales Win/Lost</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="win" stroke="#4CAF50" name="Win" />
            <Line type="monotone" dataKey="lost" stroke="#F44336" name="Lost" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
