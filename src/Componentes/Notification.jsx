import { useSelector } from "react-redux"

const NotificationDisplay = () => {
  const notication = useSelector(state => state.notification)
  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1
  }
  if(!notication || notication === ''){
    return null
  }
  console.log(notication)
  return (
    <div style={style}>
      {notication}
    </div>
  )
}

export default NotificationDisplay