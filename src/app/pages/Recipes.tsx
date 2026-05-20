import { useState } from 'react';
import { Sparkles, ChefHat, AlertTriangle, CheckCircle } from 'lucide-react';
import { RecipeCard } from '../components/RecipeCard';
import { suggestedRecipes, foodInventory } from '../data/mockData';
import { toast } from 'sonner';

export function Recipes() {
  const [acceptedRecipes, setAcceptedRecipes] = useState<Set<string>>(new Set());

  const expiringItems = foodInventory.filter(item => item.daysUntilExpiry <= 3);

  const handleAcceptRecipe = (recipeId: string) => {
    const recipe = suggestedRecipes.find(r => r.id === recipeId);
    if (!recipe) return;

    setAcceptedRecipes(prev => new Set(prev).add(recipeId));
    
    // Mostrar notificación de éxito
    toast.success('¡Receta aceptada!', {
      description: `Los ingredientes de "${recipe.name}" han sido descontados del inventario.`,
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="size-6" />
              <h1 className="text-3xl font-bold">Motor de Recetas IA</h1>
            </div>
            <p className="text-emerald-50 text-lg">
              Recetas inteligentes basadas en tus ingredientes próximos a caducar
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 text-center">
            <p className="text-2xl font-bold">{expiringItems.length}</p>
            <p className="text-sm text-emerald-50">Por caducar</p>
          </div>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Recetas Disponibles</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{suggestedRecipes.length}</p>
            </div>
            <ChefHat className="size-12 text-emerald-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Ingredientes Urgentes</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{expiringItems.length}</p>
            </div>
            <AlertTriangle className="size-12 text-amber-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Recetas Aceptadas</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{acceptedRecipes.size}</p>
            </div>
            <CheckCircle className="size-12 text-green-500" />
          </div>
        </div>
      </div>

      {/* Info banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
        <Sparkles className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-blue-900">¿Cómo funciona?</h3>
          <p className="text-sm text-blue-700 mt-1">
            Nuestra IA analiza tus ingredientes próximos a caducar y genera recetas optimizadas para aprovecharlos.
            Al aceptar una receta, los ingredientes se descontarán automáticamente de tu inventario.
          </p>
        </div>
      </div>

      {/* Recipes grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Recetas Sugeridas</h2>
          <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center gap-1">
            <Sparkles className="size-4" />
            Generar más recetas
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suggestedRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onAccept={handleAcceptRecipe}
            />
          ))}
        </div>
      </div>

      {/* Expiring ingredients sidebar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <AlertTriangle className="size-5 text-amber-500" />
          Ingredientes que debes usar pronto
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {expiringItems.map((item) => (
            <div key={item.id} className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="font-medium text-gray-900 text-sm">{item.name}</p>
              <p className="text-xs text-amber-700 mt-1">
                {item.daysUntilExpiry === 0 ? 'Hoy' : `${item.daysUntilExpiry} día(s)`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
