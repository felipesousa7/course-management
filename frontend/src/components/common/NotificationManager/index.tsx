import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import { useAppSelector, useAppDispatch } from '../../../store/hooks';
import { removeNotification } from '../../../store/slices/uiSlice';

export const NotificationManager: React.FC = () => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(state => state.ui.notifications);

  useEffect(() => {
    notifications.forEach(notification => {
      // Mostrar notificação baseada no tipo
      switch (notification.type) {
        case 'success':
          toast.success(notification.message);
          break;
        case 'error':
          toast.error(notification.message);
          break;
        case 'warning':
          toast.warning(notification.message);
          break;
        case 'info':
          toast.info(notification.message);
          break;
        default:
          toast(notification.message);
      }
      
      // Remover notificação após mostrar
      dispatch(removeNotification(notification.id));
    });
  }, [notifications, dispatch]);

  return null;
};
