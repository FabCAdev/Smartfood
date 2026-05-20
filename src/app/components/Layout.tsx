import { Link, Outlet, useLocation } from 'react-router';
import { Package, ChefHat, TrendingUp, Leaf, ShoppingCart, Share2, LogOut } from 'lucide-react';
import { useState } from 'react';
import { ShareInventoryDialog } from './ShareInventoryDialog';

export function Layout() {
  const location = useLocation();
  const [shareDialogOpen, setShareDialogOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-emerald-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-2 rounded-lg">
                <Leaf className="size-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                  SmartFood
                </span>
                <p className="text-xs text-gray-500">Reduce el desperdicio</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-1">
              <Link
                to="/"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive('/')
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Package className="size-4" />
                <span className="hidden sm:inline">Inventario</span>
              </Link>
              <Link
                to="/shopping"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive('/shopping')
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <ShoppingCart className="size-4" />
                <span className="hidden sm:inline">Compras</span>
              </Link>
              <Link
                to="/recipes"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive('/recipes')
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <ChefHat className="size-4" />
                <span className="hidden sm:inline">Recetas IA</span>
              </Link>
              <Link
                to="/metrics"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive('/metrics')
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <TrendingUp className="size-4" />
                <span className="hidden sm:inline">Métricas</span>
              </Link>

              {/* Botón compartir */}
              <button
                onClick={() => setShareDialogOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-gray-600 hover:bg-gray-100"
                aria-label="Compartir inventario"
              >
                <Share2 className="size-4" />
              </button>

              {/* Botón logout */}
              <Link
                to="/login"
                className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-gray-600 hover:bg-gray-100"
                aria-label="Cerrar sesión"
              >
                <LogOut className="size-4" />
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>SmartFood © 2026 - Tecnología para un futuro sostenible</p>
            <p className="mt-1">Cumple con WCAG 2.1 Nivel AA</p>
          </div>
        </div>
      </footer>

      {/* Share Dialog */}
      <ShareInventoryDialog open={shareDialogOpen} onOpenChange={setShareDialogOpen} />
    </div>
  );
}
