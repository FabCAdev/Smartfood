import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Leaf, Mail, Lock, User, CheckCircle2 } from 'lucide-react';

export function SignUp() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validación simple de contraseñas
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    if (!acceptTerms) {
      alert('Debes aceptar los términos y condiciones');
      return;
    }

    // Aquí iría la lógica de registro con Supabase
    // Por ahora simulamos el registro exitoso
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validación de fortaleza de contraseña
  const isPasswordStrong = formData.password.length >= 8;
  const passwordsMatch = formData.password === formData.confirmPassword && formData.confirmPassword !== '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo y Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 rounded-2xl mb-4 shadow-lg">
            <Leaf className="size-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
            Únete a SmartFood
          </h1>
          <p className="text-gray-600 mt-2">
            Crea tu cuenta en segundos y comienza a reducir el desperdicio
          </p>
        </div>

        {/* Formulario de Registro */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nombre */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="size-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="Juan Pérez"
                  aria-label="Ingresa tu nombre completo"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Correo electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="size-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="tu@email.com"
                  aria-label="Ingresa tu correo electrónico"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="Mínimo 8 caracteres"
                  aria-label="Crea una contraseña segura"
                  minLength={8}
                />
              </div>
              {formData.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className={`size-2 rounded-full ${isPasswordStrong ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  <span className={`text-xs ${isPasswordStrong ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {isPasswordStrong ? 'Contraseña fuerte' : 'Contraseña débil (mínimo 8 caracteres)'}
                  </span>
                </div>
              )}
            </div>

            {/* Confirmar Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirmar contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="Repite tu contraseña"
                  aria-label="Confirma tu contraseña"
                />
              </div>
              {formData.confirmPassword && (
                <div className="mt-2 flex items-center gap-2">
                  {passwordsMatch ? (
                    <>
                      <CheckCircle2 className="size-4 text-emerald-500" />
                      <span className="text-xs text-emerald-600">Las contraseñas coinciden</span>
                    </>
                  ) : (
                    <>
                      <div className="size-2 rounded-full bg-red-500" />
                      <span className="text-xs text-red-600">Las contraseñas no coinciden</span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Términos y condiciones */}
            <div className="flex items-start">
              <div className="flex items-center h-6">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="size-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                  required
                />
              </div>
              <div className="ml-3">
                <label htmlFor="terms" className="text-sm text-gray-700">
                  Acepto los{' '}
                  <a href="#" className="text-emerald-600 hover:text-emerald-500 font-medium">
                    Términos de Servicio
                  </a>{' '}
                  y la{' '}
                  <a href="#" className="text-emerald-600 hover:text-emerald-500 font-medium">
                    Política de Privacidad
                  </a>
                </label>
              </div>
            </div>

            {/* Botón de Registro */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 px-4 rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg font-medium"
            >
              Crear mi cuenta
            </button>
          </form>

          {/* Divider */}
          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">¿Ya tienes cuenta?</span>
            </div>
          </div>

          {/* Link a Login */}
          <div className="mt-6">
            <Link
              to="/login"
              className="w-full flex justify-center items-center py-3 px-4 border-2 border-emerald-500 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-all font-medium"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>

        {/* Beneficios */}
        <div className="mt-8 bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-emerald-100">
          <p className="text-sm text-gray-600 font-medium mb-2">¿Por qué unirte a SmartFood?</p>
          <ul className="space-y-2 text-xs text-gray-500">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-500 flex-shrink-0" />
              <span>Reduce hasta un 40% el desperdicio de alimentos</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-500 flex-shrink-0" />
              <span>Ahorra dinero y ayuda al planeta</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-500 flex-shrink-0" />
              <span>Recetas inteligentes con IA</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
