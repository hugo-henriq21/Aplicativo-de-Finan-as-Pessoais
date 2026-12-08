import "./barchartbox.css";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Tooltip,
} from "recharts";

import formatCurrency from "../../utils/formatCurrency";

interface IBarChartProps {
  title: string;
  data: {
    name: string;
    amount: number;
    percent: number;
    color: string;
  }[];
}

export default function BarChartBox({ title, data }: IBarChartProps) {
  return (
    <div className="main-barchartbox">
      <aside className="sideLeft-barchartbox">
        <h2>{title}</h2>

        <ul className="legendContainer-barchartbox">
          {data.map((indicator) => (
            <li key={indicator.name} className="legend-barchartbox">
              <div style={{ backgroundColor: indicator.color }}>
                {indicator.percent}%
              </div>
              <span>{indicator.name}</span>
            </li>
          ))}
        </ul>
      </aside>

      <main className="sideRight-barchartbox">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <Bar dataKey="amount" name="Valor">
              {data.map((indicator) => (
                <Cell
                  key={indicator.name}
                  fill={indicator.color}
                  cursor="pointer"
                />
              ))}
            </Bar>
            <Tooltip
              cursor={{ fill: "none" }}
              formatter={(value) => formatCurrency(Number(value))}
            />
          </BarChart>
        </ResponsiveContainer>
      </main>
    </div>
  );
}
