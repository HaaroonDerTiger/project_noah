import React from 'react';
import { 
  AreaChart, Area, 
  ResponsiveContainer, 
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip 
} from 'recharts';
import { TrendingUp, Package, AlertTriangle, CheckCircle } from 'lucide-react';

const microData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

const distributionData = [
  { name: 'Electronics', value: 400 },
  { name: 'Furniture', value: 300 },
  { name: 'Textiles', value: 300 },
  { name: 'Tools', value: 200 },
];

const COLORS = ['#2e7d32', '#4caf50', '#81c784', '#a5d6a7'];

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="card stat-card">
    <div className="stat-header">
      <div className="stat-icon" style={{ backgroundColor: `${color}20`, color }}>
        <Icon size={20} />
      </div>
      <div className="stat-info">
        <span className="stat-title">{title}</span>
        <h3 className="stat-value">{value}</h3>
      </div>
      <div className="stat-change positive">
        <TrendingUp size={14} />
        <span>{change}</span>
      </div>
    </div>
    <div className="micro-chart">
      <ResponsiveContainer width="100%" height={50}>
        <AreaChart data={microData}>
          <defs>
            <linearGradient id={`colorValue-${title}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            fillOpacity={1} 
            fill={`url(#colorValue-${title})`} 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-grid">
      <div className="stats-row">
        <StatCard title="Total Stock" value="12,482" change="+12%" icon={Package} color="#2e7d32" />
        <StatCard title="Pending Orders" value="145" change="+5%" icon={AlertTriangle} color="#f97316" />
        <StatCard title="Completed Today" value="84" change="+18%" icon={CheckCircle} color="#3b82f6" />
      </div>

      <div className="charts-row">
        <div className="card chart-card">
          <h3>Inventory Distribution</h3>
          <div className="pie-container">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141b14', border: '1px solid #262c26' }}
                  itemStyle={{ color: '#e6e8e6' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pie-legend">
              {distributionData.map((entry, index) => (
                <div key={entry.name} className="legend-item">
                  <span className="dot" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  <span className="label">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card chart-card flex-2">
          <h3>Recent Stock Movements</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={microData}>
              <XAxis dataKey="name" stroke="#a3a8a3" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#a3a8a3" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{fill: '#1b261b'}}
                contentStyle={{ backgroundColor: '#141b14', border: '1px solid #262c26' }}
              />
              <Bar dataKey="value" fill="#2e7d32" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <style>{`
        .dashboard-grid {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .stats-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .stat-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .stat-header {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stat-info {
          flex: 1;
        }
        .stat-title {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
        }
        .stat-change {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 20px;
          background-color: rgba(46, 125, 50, 0.1);
        }
        .stat-change.positive {
          color: #4caf50;
        }
        .charts-row {
          display: flex;
          gap: 1.5rem;
        }
        .chart-card {
          flex: 1;
        }
        .chart-card.flex-2 {
          flex: 2;
        }
        .chart-card h3 {
          font-size: 1rem;
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
        }
        .pie-container {
          display: flex;
          align-items: center;
        }
        .pie-legend {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
