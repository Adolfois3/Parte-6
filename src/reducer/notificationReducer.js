import { createSlice } from "@reduxjs/toolkit"

const initialState = ''

const notificationSlice = createSlice({
    name:'notification',
    initialState,
    reducers:{
        notificationVote(state, action){
            return action.payload
        },
        clearNotification(){
            return ''
        }
    }


})


export const {notificationVote, clearNotification} = notificationSlice.actions
export default notificationSlice.reducer

export const setNotification = (content, duration)=>{
    return async (dispatch) =>{
        console.log(`[Thunk] Notificación disparada: "${content}"`);
        dispatch(notificationVote(content))

        setTimeout(()=>{
            dispatch(clearNotification())
        }, duration * 1000)
    }
}
