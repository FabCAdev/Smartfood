import { useState } from 'react';
import { Share2, Copy, Mail, Users, Check, Link as LinkIcon, UserPlus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { toast } from 'sonner';

interface ShareInventoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SharedUser {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'editor' | 'viewer';
  addedDate: Date;
}

// Mock data de usuarios compartidos
const MOCK_SHARED_USERS: SharedUser[] = [
  { id: '1', name: 'María García', email: 'maria@example.com', role: 'editor', addedDate: new Date('2026-05-15') },
  { id: '2', name: 'Carlos López', email: 'carlos@example.com', role: 'viewer', addedDate: new Date('2026-05-18') },
];

export function ShareInventoryDialog({ open, onOpenChange }: ShareInventoryDialogProps) {
  const [sharedUsers, setSharedUsers] = useState<SharedUser[]>(MOCK_SHARED_USERS);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'editor' | 'viewer'>('editor');
  const [copied, setCopied] = useState(false);

  // URL de compartir simulado
  const shareUrl = 'https://smartfood.app/shared/abc123xyz456';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success('Enlace copiado al portapapeles');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();

    if (!inviteEmail) {
      toast.error('Por favor ingresa un correo electrónico');
      return;
    }

    // Validación simple de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inviteEmail)) {
      toast.error('Por favor ingresa un correo electrónico válido');
      return;
    }

    // Aquí iría la lógica para enviar invitación con Supabase
    const newUser: SharedUser = {
      id: Date.now().toString(),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      role: inviteRole,
      addedDate: new Date(),
    };

    setSharedUsers([...sharedUsers, newUser]);
    setInviteEmail('');
    toast.success(`Invitación enviada a ${inviteEmail}`, {
      description: `Tendrá permisos de ${inviteRole === 'editor' ? 'edición' : 'solo lectura'}`,
    });
  };

  const handleRemoveUser = (userId: string) => {
    const user = sharedUsers.find(u => u.id === userId);
    setSharedUsers(sharedUsers.filter(u => u.id !== userId));
    toast.success(`${user?.name} removido del inventario compartido`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Share2 className="size-6 text-blue-600" />
            </div>
            Compartir Inventario
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Invita a miembros de tu hogar o equipo para gestionar el inventario juntos
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Compartir por enlace */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <LinkIcon className="size-4" />
              Compartir por enlace
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-3">
                Cualquier persona con este enlace podrá ver y editar tu inventario
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 outline-none"
                  aria-label="Enlace de invitación"
                />
                <button
                  onClick={handleCopyLink}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    copied
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                  aria-label="Copiar enlace"
                >
                  {copied ? (
                    <>
                      <Check className="size-5" />
                    </>
                  ) : (
                    <>
                      <Copy className="size-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Invitar por email */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Mail className="size-4" />
              Invitar por correo electrónico
            </h3>
            <form onSubmit={handleSendInvite} className="space-y-3">
              <div>
                <input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  aria-label="Correo electrónico del invitado"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as 'editor' | 'viewer')}
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  aria-label="Rol del invitado"
                >
                  <option value="editor">Puede editar</option>
                  <option value="viewer">Solo lectura</option>
                </select>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-md font-medium flex items-center gap-2"
                >
                  <UserPlus className="size-4" />
                  Enviar
                </button>
              </div>
            </form>
          </div>

          {/* Lista de usuarios con acceso */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Users className="size-4" />
              Personas con acceso ({sharedUsers.length + 1})
            </h3>
            <div className="space-y-2">
              {/* Usuario actual (owner) */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-600 size-10 rounded-full flex items-center justify-center text-white font-semibold">
                      T
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Tú (Propietario)</p>
                      <p className="text-sm text-gray-600">tu@email.com</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                    Propietario
                  </span>
                </div>
              </div>

              {/* Usuarios compartidos */}
              {sharedUsers.map((user) => (
                <div
                  key={user.id}
                  className="bg-white border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-500 size-10 rounded-full flex items-center justify-center text-white font-semibold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === 'editor'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {user.role === 'editor' ? 'Editor' : 'Lector'}
                      </span>
                      <button
                        onClick={() => handleRemoveUser(user.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors p-1"
                        aria-label={`Remover a ${user.name}`}
                      >
                        <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Información sobre roles */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2 text-sm">Sobre los permisos:</h4>
            <ul className="space-y-1 text-xs text-blue-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">•</span>
                <span><strong>Editor:</strong> Puede agregar, editar y eliminar productos del inventario</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">•</span>
                <span><strong>Lector:</strong> Solo puede ver el inventario, sin hacer cambios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">•</span>
                <span><strong>Propietario:</strong> Control total sobre el inventario y permisos</span>
              </li>
            </ul>
          </div>

          {/* Botón de cerrar */}
          <div className="flex justify-end pt-2 border-t">
            <button
              onClick={() => onOpenChange(false)}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all font-medium"
            >
              Cerrar
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
