import type { ReactNode } from "react";

interface DialogProps {
  isOpen: boolean; // هل الـ Dialog مفتوح أم لا
  onClose: () => void; // دالة لإغلاق الـ Dialog
  title: string; // عنوان الـ Dialog
  children: ReactNode; // محتوى الـ Dialog
}

const Dialog = ({ isOpen, onClose, title, children }: DialogProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
      <div className="bg-white rounded-xl shadow-lg max-w-lg w-full p-6 relative">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <div className="mb-4">{children}</div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default Dialog;
