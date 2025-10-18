import { useNotificationValue } from "./useNotification"

const Notification = () => {

  const notification = useNotificationValue()

  if(!notification || !notification.message){
    return
  }
  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={style}>
      {notification.message}
    </div>
  )
}

export default Notification
