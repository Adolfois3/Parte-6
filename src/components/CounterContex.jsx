import { createContext, useContext, useReducer } from "react"

const notificationReducer = (state, action)=>{
    switch(action.type){
        case'SET':
        return {message: action.payload, type:'SUCCES'}
        case'CLEAR':
        return {message: null, type:null}
        default:
            return state
    }
}
const NotificationContext = createContext()

export const NotificationProvider = (props)=>{
    const [ notification, notificationDispatch] = useReducer(notificationReducer, {message:null, type:null})

    return(
        <NotificationContext.Provider value={[notification, notificationDispatch]}>
            {props.children}
        </NotificationContext.Provider>
    )
}

export default NotificationContext


