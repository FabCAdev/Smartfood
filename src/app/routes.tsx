import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Recipes } from './pages/Recipes';
import { Metrics } from './pages/Metrics';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { ShoppingList } from './pages/ShoppingList';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/signup',
    Component: SignUp,
  },
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: 'recipes',
        Component: Recipes,
      },
      {
        path: 'metrics',
        Component: Metrics,
      },
      {
        path: 'shopping',
        Component: ShoppingList,
      },
    ],
  },
]);
