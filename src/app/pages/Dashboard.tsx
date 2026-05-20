import { useState } from 'react';
import { Plus, Search, AlertCircle, Package } from 'lucide-react';
import { FoodCard } from '../components/FoodCard';
import { AddFoodDialog } from '../components/AddFoodDialog';
import { foodInventory } from '../data/mockData';

export function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  // Categorías únicas
  const categories = ['Todas', ...Array.from(new Set(foodInventory.map(item => item.category)))];

  // Filtrar inventario
  const filteredInventory = foodInventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Agrupar por urgencia
  const expiringToday = filteredInventory.filter(item => item.daysUntilExpiry === 0);
  const expiringTomorrow = filteredInventory.filter(item => item.daysUntilExpiry === 1);
  const expiringSoon = filteredInventory.filter(item => item.daysUntilExpiry > 1 && item.daysUntilExpiry <= 3);
  const fresh = filteredInventory.filter(item => item.daysUntilExpiry > 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventario de Alimentos</h1>
          <p className="text-gray-600 mt-1">Gestiona tus productos y evita el desperdicio</p>
        </div>
        <button
          onClick={() => setAddDialogOpen(true)}
          className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all flex items-center gap-2 shadow-md"
        >
          <Plus className="size-5" />
          Agregar Producto
        </button>
      </div>

      {/* Alert banner */}
      {(expiringToday.length > 0 || expiringTomorrow.length > 0) && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="size-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-amber-900">¡Atención! Productos por caducar</h3>
            <p className="text-sm text-amber-700 mt-1">
              Tienes {expiringToday.length} producto(s) que caducan hoy y {expiringTomorrow.length} que caducan mañana.
              Revisa las recetas sugeridas para aprovecharlos.
            </p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedCategory === category
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory sections */}
      {expiringToday.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-3 bg-red-500 rounded-full" />
            <h2 className="text-xl font-semibold text-gray-900">Caducan Hoy ({expiringToday.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {expiringToday.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {expiringTomorrow.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-3 bg-amber-500 rounded-full" />
            <h2 className="text-xl font-semibold text-gray-900">Caducan Mañana ({expiringTomorrow.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {expiringTomorrow.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {expiringSoon.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-3 bg-yellow-500 rounded-full" />
            <h2 className="text-xl font-semibold text-gray-900">Caducan Pronto (2-3 días) ({expiringSoon.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {expiringSoon.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {fresh.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-3 bg-emerald-500 rounded-full" />
            <h2 className="text-xl font-semibold text-gray-900">Productos Frescos ({fresh.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {fresh.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {filteredInventory.length === 0 && (
        <div className="text-center py-16">
          <Package className="size-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No se encontraron productos</h3>
          <p className="text-gray-500">Intenta cambiar los filtros o agregar nuevos productos</p>
        </div>
      )}

      {/* Add Food Dialog */}
      <AddFoodDialog open={addDialogOpen} onOpenChange={setAddDialogOpen} />
    </div>
  );
}
