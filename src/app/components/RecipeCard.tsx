import { Clock, ChefHat, AlertTriangle, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Recipe } from '../data/mockData';
import { useState } from 'react';

interface RecipeCardProps {
  recipe: Recipe;
  onAccept: (recipeId: string) => void;
}

export function RecipeCard({ recipe, onAccept }: RecipeCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  const handleAccept = () => {
    setIsAccepted(true);
    onAccept(recipe.id);
    setTimeout(() => {
      setIsAccepted(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-emerald-100 to-blue-100 relative overflow-hidden">
        <ImageWithFallback
          src={`https://source.unsplash.com/800x600/?${encodeURIComponent(recipe.image)}`}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-sm">
          <AlertTriangle className="size-4 text-amber-500" />
          <span className="font-medium text-gray-700">{recipe.expiringIngredients.length} por caducar</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{recipe.name}</h3>
        
        {/* Meta info */}
        <div className="flex gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="size-4" />
            <span>{recipe.prepTime} min</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="size-4" />
            <span>{recipe.difficulty}</span>
          </div>
        </div>

        {/* Expiring ingredients highlight */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Ingredientes a punto de caducar:</p>
          <div className="flex flex-wrap gap-2">
            {recipe.expiringIngredients.map((ingredient, index) => (
              <span
                key={index}
                className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* All ingredients */}
        {isExpanded && (
          <div className="mb-4 animate-in slide-in-from-top duration-300">
            <p className="text-sm font-medium text-gray-700 mb-2">Todos los ingredientes:</p>
            <ul className="text-sm text-gray-600 space-y-1">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="size-1.5 bg-emerald-500 rounded-full" />
                  {ingredient}
                </li>
              ))}
            </ul>

            <p className="text-sm font-medium text-gray-700 mt-4 mb-2">Instrucciones:</p>
            <ol className="text-sm text-gray-600 space-y-2">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-2">
                  <span className="font-medium text-emerald-600">{index + 1}.</span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {isExpanded ? 'Ver menos' : 'Ver detalles'}
          </button>
          <button
            onClick={handleAccept}
            disabled={isAccepted}
            className={`flex-1 px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 ${
              isAccepted
                ? 'bg-green-500 text-white'
                : 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700'
            }`}
          >
            {isAccepted ? (
              <>
                <CheckCircle className="size-4" />
                ¡Aceptada!
              </>
            ) : (
              'Aceptar receta'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}