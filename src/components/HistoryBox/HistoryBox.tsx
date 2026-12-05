import "./historybox.css";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import formatCurrency from "../../utils/formatCurrency";

interface IHistoryBoxProps {
  data: {
    month: string;
    amountEntry: number;
    amountOutput: number;
  }[];
  lineColorAmountEntry: string;
  lineColorAmountOutput: string;
}

export default function HistoryBox({
  data,
  lineColorAmountEntry,
  lineColorAmountOutput,
}: IHistoryBoxProps) {
  return (
    <div className="main-historybox">
      <header className="header-historybox">
        <h2>Histórico de saldo</h2>

        <ul className="legendContainer-historybox">
          <li className="legend-historybox">
            <div style={{ backgroundColor: lineColorAmountEntry }}></div>
            <span>Entradas</span>
          </li>

          <li className="legend-historybox">
            <div style={{ backgroundColor: lineColorAmountOutput }}></div>
            <span>Saídas</span>
          </li>
        </ul>
      </header>

      <div className="chartContainer-historybox">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#cecece" />
            <XAxis dataKey="month" stroke="#cecece" />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Line
              type="monotone"
              dataKey="amountEntry"
              name="Entradas"
              stroke={lineColorAmountEntry}
              strokeWidth={5}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
            />
            <Line
              type="monotone"
              dataKey="amountOutput"
              name="Saídas"
              stroke={lineColorAmountOutput}
              strokeWidth={5}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
