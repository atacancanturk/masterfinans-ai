import { useEffect } from "react";

function NotificationToast({
    notification,
    onClose,
    onConfirm,
    onCancel,
}) {
    useEffect(() => {
        if (!notification) {
            return;
        }

        if (notification.type === "confirm") {
            return;
        }

        const timer = setTimeout(() => {
            onClose();
        }, 3500);

        return () => clearTimeout(timer);
    }, [notification, onClose]);

    if (!notification) {
        return null;
    }

    const typeStyles = {
        success: "border-green-500/30 bg-green-500/10 text-green-300",
        error: "border-red-500/30 bg-red-500/10 text-red-300",
        info: "border-finwise-blue/30 bg-finwise-blue/10 text-finwise-blue",
        confirm: "border-yellow-500/30 bg-yellow-500/10 text-yellow-300",
    };

    const titleStyles = {
        success: "text-green-300",
        error: "text-red-300",
        info: "text-finwise-blue",
        confirm: "text-yellow-300",
    };

    return (
        <div className="fixed right-6 top-6 z-50 w-[calc(100%-3rem)] max-w-md animate-toast-in">
            <div
                className={`rounded-2xl border p-5 shadow-2xl backdrop-blur ${typeStyles[notification.type]}`}
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className={`text-sm font-semibold ${titleStyles[notification.type]}`}>
                            {notification.title}
                        </p>

                        <p className="mt-2 text-sm leading-6 text-slate-200">
                            {notification.message}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-2 py-1 text-sm text-slate-400 transition hover:bg-white/10 hover:text-white"
                    >
                        ×
                    </button>
                </div>

                {notification.type === "confirm" && (
                    <div className="mt-4 flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={onConfirm}
                            className="rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-yellow-300"
                        >
                            Onayla
                        </button>

                        <button
                            type="button"
                            onClick={onCancel}
                            className="rounded-xl border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-400"
                        >
                            Vazgeç
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default NotificationToast;