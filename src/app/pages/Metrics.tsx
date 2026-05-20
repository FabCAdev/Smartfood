import { TrendingUp, DollarSign, Leaf, Package, ArrowUp, ArrowDown } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { monthlyMetrics, currentMonthSummary } from '../data/mockData';

export function Metrics() {
  // Datos para el gráfico de pastel
  const pieData = [
    { name: 'Aprovechado', value: currentMonthSummary.totalItemsSaved, color: '#10B981' },
    { name: 'Desperdiciado', value: currentMonthSummary.totalItemsWasted, color: '#EF4444' }
  ];

  // Calcular porcentaje de ahorro
  const savingsPercentage = Math.round(
    (currentMonthSummary.totalItemsSaved / (currentMonthSummary.totalItemsSaved + currentMonthSummary.totalItemsWasted)) * 100
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Métricas de Ahorro</h1>
        <p className="text-gray-600 mt-1">Visualiza tu impacto en la reducción del desperdicio</p>
      </div>

      {/* Key metrics cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Money saved */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="size-8" />
            <div className="bg-white/20 rounded-full px-2 py-1 flex items-center gap-1 text-xs">
              <ArrowUp className="size-3" />
              <span>+12%</span>
            </div>
          </div>
          <p className="text-emerald-100 text-sm">Ahorro del mes</p>
          <p className="text-3xl font-bold mt-1">€{currentMonthSummary.moneySaved.toFixed(2)}</p>
        </div>

        {/* Items saved */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Package className="size-8" />
            <div className="bg-white/20 rounded-full px-2 py-1 flex items-center gap-1 text-xs">
              <ArrowUp className="size-3" />
              <span>+8%</span>
            </div>
          </div>
          <p className="text-blue-100 text-sm">Alimentos Aprovechados</p>
          <p className="text-3xl font-bold mt-1">{currentMonthSummary.totalItemsSaved}</p>
        </div>

        {/* CO2 reduced */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Leaf className="size-8" />
            <div className="bg-white/20 rounded-full px-2 py-1 flex items-center gap-1 text-xs">
              <ArrowDown className="size-3" />
              <span>-15%</span>
            </div>
          </div>
          <p className="text-green-100 text-sm">CO₂ Evitado</p>
          <p className="text-3xl font-bold mt-1">{currentMonthSummary.co2Reduced} kg</p>
        </div>

        {/* Success rate */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="size-8" />
            <div className="bg-white/20 rounded-full px-2 py-1 flex items-center gap-1 text-xs">
              <ArrowUp className="size-3" />
              <span>+5%</span>
            </div>
          </div>
          <p className="text-purple-100 text-sm">Tasa de Aprovechamiento</p>
          <p className="text-3xl font-bold mt-1">{savingsPercentage}%</p>
        </div>
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart - Monthly comparison */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Aprovechado vs. Desperdiciado (Últimos 5 meses)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="saved" fill="#10B981" name="Aprovechado" radius={[8, 8, 0, 0]} />
              <Bar dataKey="wasted" fill="#EF4444" name="Desperdiciado" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart - Current month */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Distribución del Mes Actual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-emerald-600">{currentMonthSummary.totalItemsSaved}</p>
              <p className="text-sm text-gray-600">Aprovechados</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{currentMonthSummary.totalItemsWasted}</p>
              <p className="text-sm text-gray-600">Desperdiciados</p>
            </div>
          </div>
        </div>
      </div>

      {/* Line chart - Savings trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Tendencia de Ahorro Económico</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyMetrics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #E5E7EB',
                borderRadius: '8px'
              }}
              formatter={(value: number) => `€${value}`}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="savings" 
              stroke="#3B82F6" 
              strokeWidth={3}
              name="Ahorro (€)"
              dot={{ fill: '#3B82F6', r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Impact summary */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl border border-emerald-200 p-6">
        <div className="flex items-start gap-3">
          <Leaf className="size-6 text-emerald-600 mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Tu Impacto Ambiental</h3>
            <p className="text-gray-700">
              ¡Excelente trabajo! Este mes has evitado desperdiciar <span className="font-semibold text-emerald-600">{currentMonthSummary.totalItemsSaved} productos</span>, 
              lo que equivale a reducir <span className="font-semibold text-emerald-600">{currentMonthSummary.co2Reduced} kg de CO₂</span> y 
              ahorrar <span className="font-semibold text-emerald-600">€{currentMonthSummary.moneySaved.toFixed(2)}</span>. 
              Esto es equivalente a plantar aproximadamente <span className="font-semibold text-emerald-600">{Math.round(currentMonthSummary.co2Reduced / 2)} árboles</span>. 
              ¡Sigue así!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
