import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';
import { useLaunchpad } from '../../context/LaunchpadContext';

const ICONS = {
  success: { Icon: CheckCircle2, color: 'var(--color-success)' },
  error: { Icon: XCircle, color: 'var(--color-error)' },
  warning: { Icon: AlertCircle, color: 'var(--color-warning)' },
  info: { Icon: Info, color: 'var(--color-accent)' },
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useLaunchpad();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => {
        const { Icon, color } = ICONS[toast.type] || ICONS.info;
        return (
          <div key={toast.id} className={`toast toast-${toast.type}`} role="status">
            <Icon size={18} color={color} style={{ marginTop: '2px', flexShrink: 0 }} />
            <div className="toast-content">
              <div className="toast-title">{toast.title}</div>
              {toast.message && <div className="toast-message">{toast.message}</div>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              style={{ color: 'var(--color-text-muted)', padding: '2px' }}
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
