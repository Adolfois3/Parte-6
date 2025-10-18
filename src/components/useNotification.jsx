import { useContext } from "react";
import NotificationContext from "./CounterContex"; 


export const useNotificationValue = () => {

    const [notification,] = useContext(NotificationContext); 
    return notification;
};

export const useNotificationDispatch = () => {
    const [, notificationDispatch] = useContext(NotificationContext);
    return notificationDispatch;
};