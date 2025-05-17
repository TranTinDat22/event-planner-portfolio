import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { clearToast } from '@/redux/slices/toastSlice';
import CloseIcon from '@/components/svg/CloseIcon';
import CheckIcon from '@/components/svg/CheckIcon';

/**
 * Toast notification component.
 * Shows a message with a progress bar and auto-dismisses after a timeout.
 */
const Toast: React.FC = () => {
  const dispatch = useDispatch();
  const currentToast = useSelector((state: RootState) => state.toast.currentToast);
  const [progress, setProgress] = useState<number>(100);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    if (!currentToast) return;

    // Reset progress and visibility when a new toast appears
    setProgress(100);
    setVisible(true);

    // Decrease progress bar width over time
    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev > 0 ? prev - 1 : 0));
    }, 30);

    // Auto-dismiss after 3 seconds
    const autoDismissTimeout = setTimeout(() => {
      setVisible(false); // Trigger slide down animation
      setTimeout(() => {
        dispatch(clearToast());
      }, 300); // Wait for animation to finish
    }, 3000);

    // Cleanup intervals and timeouts on unmount or toast change
    return () => {
      clearInterval(progressInterval);
      clearTimeout(autoDismissTimeout);
    };
  }, [currentToast, dispatch]);

  if (!currentToast) return null;

  return (
    <div
      className={`fixed z-[2000] bottom-4 right-4 w-[360px] bg-white shadow-lg rounded-md overflow-hidden border border-grey ${
        visible ? 'animate-slideUp' : 'animate-slideDown'
      }`}
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center">
          {currentToast.type === 'success' ? (
            <CheckIcon />
          ) : (
            <span className="text-red-500 text-lg mr-2">❗</span>
          )}
          <span className="flex-1 text-dark-grey text-sm ml-4 break-words">
            {currentToast.message}
          </span>
        </div>
        <button
          onClick={() => dispatch(clearToast())}
          className="text-dark-grey"
          aria-label="Close toast"
        >
          <CloseIcon />
        </button>
      </div>
      <div
        className={`h-1 ${
          currentToast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default Toast;
