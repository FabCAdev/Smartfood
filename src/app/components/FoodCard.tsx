import { AlertCircle, Clock, CheckCircle } from 'lucide-react';
import type { FoodItem } from '../data/mockData';

interface FoodCardProps {
  item: FoodItem;
}

export function FoodCard({ item }: FoodCardProps) {
  // Función para determinar el estado del semáforo
  const getExpiryStatus = (days: number) => {
    if (days === 0) return { color: 'red', label: 'Expira hoy', icon: AlertCircle, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700' };
    if (days === 1) return { color: 'orange', label: 'Expira mañana', icon: AlertCircle, bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700' };
    if (days <= 3) return { color: 'yellow', label: `${days} días`, icon: Clock, bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700' };
    return { color: 'green', label: `${days} días`, icon: CheckCircle, bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700' };
  };

  const status = getExpiryStatus(item.daysUntilExpiry);
  const StatusIcon = status.icon;

  return (
    <div className={`bg-white rounded-xl border-2 ${status.border} p-4 hover:shadow-lg transition-all`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{item.name}</h3>
          <p className="text-sm text-gray-500">{item.category}</p>
        </div>
        <div className={`flex items-center gap-1 ${status.bg} ${status.text} px-2 py-1 rounded-full text-xs font-medium`}>
          <StatusIcon className="size-3" />
          <span>{status.label}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <p className="text-gray-500">Cantidad</p>
          <p className="font-medium text-gray-900">{item.quantity} {item.unit}</p>
        </div>
        <div>
          <p className="text-gray-500">Valor</p>
          <p className="font-medium text-gray-900">€{item.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          Vence: {item.expiryDate.toLocaleDateString('es-ES', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
          })}
        </p>
      </div>
    </div>
  );
}
