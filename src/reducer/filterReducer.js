import { createSlice } from "@reduxjs/toolkit"

const initialState = ''


const filterSlice = createSlice({
    name:'filter',
    initialState,
    reducers:{
        setFilter(state, action){
            return action.payload
        }
    }
})




const {setFilter} = filterSlice.actions

export {setFilter}

export default filterSlice.reducer

