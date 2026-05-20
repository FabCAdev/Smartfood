import { useState } from 'react';
import { X, Plus, Calendar, Package, Tag, DollarSign, Scan } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { toast } from 'sonner';

interface AddFoodDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CATEGORIES = [
  'Lácteos',
  'Verduras',
  'Frutas',
  'Carnes',
  'Pescados',
  'Bebidas',
  'Granos',
  'Congelados',
  'Enlatados',
  'Otros',
];

const QUICK_ITEMS = [
  { name: 'Leche', category: 'Lácteos', unit: 'L', defaultQuantity: 1 },
  { name: 'Pan', category: 'Otros', unit: 'unidad', defaultQuantity: 1 },
  { name: 'Huevos', category: 'Lácteos', unit: 'unidades', defaultQuantity: 12 },
  { name: 'Tomates', category: 'Verduras', unit: 'kg', defaultQuantity: 0.5 },
  { name: 'Yogurt', category: 'Lácteos', unit: 'unidades', defaultQuantity: 4 },
  { name: 'Manzanas', category: 'Frutas', unit: 'kg', defaultQuantity: 1 },
];

export function AddFoodDialog({ open, onOpenChange }: AddFoodDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    unit: '',
    expiryDate: '',
    price: '',
  });

  const [showQuickAdd, setShowQuickAdd] = useState(true);

  const handleQuickAdd = (item: typeof QUICK_ITEMS[0]) => {
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.defaultQuantity.toString(),
      unit: item.unit,
      expiryDate: '',
      price: '',
    });
    setShowQuickAdd(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validación
    if (!formData.name || !formData.category || !formData.quantity || !formData.expiryDate) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    // Aquí iría la lógica para guardar en Supabase
    toast.success(`${formData.name} agregado al inventario exitosamente`, {
      description: `Caduca el ${new Date(formData.expiryDate).toLocaleDateString('es-ES')}`,
    });

    // Resetear formulario
    setFormData({
      name: '',
      category: '',
      quantity: '',
      unit: '',
      expiryDate: '',
      price: '',
    });
    setShowQuickAdd(true);
    onOpenChange(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <Plus className="size-6 text-emerald-600" />
            </div>
            Agregar Producto
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Completa la información del producto. Los campos con * son obligatorios.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Botón de escaneo (placeholder para futuro) */}
          <button
            type="button"
            className="w-full border-2 border-dashed border-emerald-300 rounded-lg py-4 px-4 hover:bg-emerald-50 transition-all flex items-center justify-center gap-2 text-emerald-700 font-medium"
            onClick={() => toast.info('Función de escaneo próximamente disponible')}
          >
            <Scan className="size-5" />
            Escanear código de barras (próximamente)
          </button>

          {/* Agregar rápido */}
          {showQuickAdd && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Agregar rápidamente:</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {QUICK_ITEMS.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleQuickAdd(item)}
                    className="px-3 py-2 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-all text-sm font-medium border border-emerald-200"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="relative mt-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-white text-gray-500">o completa manualmente</span>
                </div>
              </div>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre del producto */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del producto *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Package className="size-4 text-gray-400" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  placeholder="Ej: Leche entera"
                  aria-label="Nombre del producto"
                />
              </div>
            </div>

            {/* Categoría */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Categoría *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Tag className="size-4 text-gray-400" />
                </div>
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none appearance-none"
                  aria-label="Categoría del producto"
                >
                  <option value="">Selecciona una categoría</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cantidad y Unidad */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                  Cantidad *
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.quantity}
                  onChange={handleChange}
                  className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  placeholder="1.5"
                  aria-label="Cantidad del producto"
                />
              </div>
              <div>
                <label htmlFor="unit" className="block text-sm font-medium text-gray-700 mb-2">
                  Unidad
                </label>
                <input
                  id="unit"
                  name="unit"
                  type="text"
                  value={formData.unit}
                  onChange={handleChange}
                  className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  placeholder="kg, L, unidades"
                  aria-label="Unidad de medida"
                />
              </div>
            </div>

            {/* Fecha de caducidad */}
            <div>
              <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de caducidad *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="size-4 text-gray-400" />
                </div>
                <input
                  id="expiryDate"
                  name="expiryDate"
                  type="date"
                  required
                  value={formData.expiryDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  aria-label="Fecha de caducidad"
                />
              </div>
            </div>

            {/* Precio (opcional) */}
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                Precio (opcional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="size-4 text-gray-400" />
                </div>
                <input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  placeholder="0.00"
                  aria-label="Precio del producto"
                />
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-3 pt-4 border-t">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2.5 rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-md font-medium"
              >
                Agregar Producto
              </button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
