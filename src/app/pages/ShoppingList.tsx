import { useState } from 'react';
import { Plus, ShoppingCart, Trash2, Check, Package, Calendar, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  checked: boolean;
  addedDate: Date;
}

// Mock data inicial
const INITIAL_SHOPPING_LIST: ShoppingItem[] = [
  { id: '1', name: 'Leche entera', category: 'Lácteos', quantity: 2, unit: 'L', checked: false, addedDate: new Date() },
  { id: '2', name: 'Tomates', category: 'Verduras', quantity: 1, unit: 'kg', checked: false, addedDate: new Date() },
  { id: '3', name: 'Pan integral', category: 'Panadería', quantity: 1, unit: 'unidad', checked: true, addedDate: new Date() },
  { id: '4', name: 'Yogurt natural', category: 'Lácteos', quantity: 4, unit: 'unidades', checked: false, addedDate: new Date() },
];

export function ShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>(INITIAL_SHOPPING_LIST);
  const [newItem, setNewItem] = useState({ name: '', quantity: '', unit: '', category: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  const toggleItemCheck = (id: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const deleteItem = (id: string) => {
    const item = items.find(i => i.id === id);
    setItems(items.filter(item => item.id !== id));
    toast.success(`${item?.name} eliminado de la lista`);
  };

  const addNewItem = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newItem.name || !newItem.quantity) {
      toast.error('Por favor completa el nombre y cantidad');
      return;
    }

    const item: ShoppingItem = {
      id: Date.now().toString(),
      name: newItem.name,
      category: newItem.category || 'Otros',
      quantity: parseFloat(newItem.quantity),
      unit: newItem.unit || 'unidades',
      checked: false,
      addedDate: new Date(),
    };

    setItems([item, ...items]);
    setNewItem({ name: '', quantity: '', unit: '', category: '' });
    setShowAddForm(false);
    toast.success(`${item.name} agregado a la lista`);
  };

  const transferToInventory = () => {
    const checkedItems = items.filter(item => item.checked);

    if (checkedItems.length === 0) {
      toast.error('Marca los productos que ya compraste');
      return;
    }

    // Aquí iría la lógica para transferir a Supabase/Inventario
    toast.success(`${checkedItems.length} producto(s) agregados al inventario`, {
      description: 'Ahora puedes registrar sus fechas de caducidad',
      action: {
        label: 'Ver inventario',
        onClick: () => window.location.href = '/',
      },
    });

    // Remover items marcados
    setItems(items.filter(item => !item.checked));
  };

  const checkedCount = items.filter(item => item.checked).length;
  const totalCount = items.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
              <ShoppingCart className="size-8 text-white" />
            </div>
            Lista de Compras
          </h1>
          <p className="text-gray-600 mt-2">
            Organiza tus compras y transfiere automáticamente al inventario
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all flex items-center gap-2 shadow-md"
        >
          <Plus className="size-5" />
          Agregar Producto
        </button>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <ShoppingCart className="size-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Productos en lista</p>
              <p className="text-2xl font-bold text-gray-900">{totalCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-3 rounded-lg">
              <Check className="size-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Productos comprados</p>
              <p className="text-2xl font-bold text-gray-900">{checkedCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-3 rounded-lg">
              <Package className="size-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pendientes</p>
              <p className="text-2xl font-bold text-gray-900">{totalCount - checkedCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Formulario de agregar */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-blue-100">
          <h3 className="font-semibold text-gray-900 mb-4">Agregar nuevo producto</h3>
          <form onSubmit={addNewItem} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="itemName" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del producto
                </label>
                <input
                  id="itemName"
                  type="text"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="Ej: Leche entera"
                  aria-label="Nombre del producto"
                />
              </div>
              <div>
                <label htmlFor="itemQuantity" className="block text-sm font-medium text-gray-700 mb-2">
                  Cantidad
                </label>
                <input
                  id="itemQuantity"
                  type="number"
                  step="0.01"
                  value={newItem.quantity}
                  onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="1.5"
                  aria-label="Cantidad"
                />
              </div>
              <div>
                <label htmlFor="itemUnit" className="block text-sm font-medium text-gray-700 mb-2">
                  Unidad
                </label>
                <input
                  id="itemUnit"
                  type="text"
                  value={newItem.unit}
                  onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="kg, L, unidades"
                  aria-label="Unidad de medida"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2.5 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-md font-medium"
              >
                Agregar a la lista
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Botón de transferir al inventario */}
      {checkedCount > 0 && (
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Calendar className="size-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-emerald-900">
                  {checkedCount} producto(s) listo(s) para transferir
                </h3>
                <p className="text-sm text-emerald-700 mt-1">
                  Los productos marcados se agregarán al inventario de tu despensa
                </p>
              </div>
            </div>
            <button
              onClick={transferToInventory}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-md flex items-center gap-2 font-medium whitespace-nowrap"
            >
              Transferir al inventario
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      )}

      {/* Lista de productos */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Productos ({totalCount})</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {items.length === 0 ? (
            <div className="p-12 text-center">
              <ShoppingCart className="size-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Tu lista está vacía</h3>
              <p className="text-gray-500">Agrega productos para empezar a organizar tus compras</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className={`p-4 hover:bg-gray-50 transition-all ${item.checked ? 'bg-gray-50/50' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleItemCheck(item.id)}
                    className="size-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                    aria-label={`Marcar ${item.name} como comprado`}
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className={`font-medium ${
                            item.checked ? 'line-through text-gray-500' : 'text-gray-900'
                          }`}
                        >
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500">{item.category}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${item.checked ? 'text-gray-500' : 'text-gray-900'}`}>
                          {item.quantity} {item.unit}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-gray-400 hover:text-red-600 transition-colors p-2"
                    aria-label={`Eliminar ${item.name}`}
                  >
                    <Trash2 className="size-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
