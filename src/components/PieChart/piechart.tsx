import "./piechart.css";

import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface IPieChartProps {
     data: {
        name: string;
        value: number;
        percent: number;
        color: string;
     }[];
 }

export default function PieChart({ data }: IPieChartProps) {
  return (
    <div className="main-piechart">
     <aside className="sideLeft-piechart">
        <h2>Relação</h2>
        <ul className="legendContainer">
            {data.map((indicator) => (
            <li key={indicator.name} className="legend">
              <div style={{ backgroundColor: indicator.color }}>
                {indicator.percent}%
              </div>
              <span>{indicator.name}</span>
            </li>
          ))}
        </ul>
     </aside>

     <main className="sideRight-piechart">
         <ResponsiveContainer>
                <RechartsPieChart>
                    <Pie data={data} dataKey="percent">
                        {
                            data.map((indicator) => (
                                <Cell key={indicator.name} fill={indicator.color} />
                            ))
                        }
                    </Pie>
                </RechartsPieChart>
            </ResponsiveContainer>
     </main>
        
     
    </div>
  );
}
