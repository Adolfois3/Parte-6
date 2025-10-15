// src/reducer/anecdoteReducer.js

import { createSlice } from "@reduxjs/toolkit"
import modulo from "../Modulos/modulo"




const anecdoteSlice = createSlice({
  name: 'anecdotes',
  
  initialState:[],
  reducers: {
    createAnecdote(state, action) {
      state.push(action.payload)
    },
    voteAnecdoteLocally(state, action) {
      const id = action.payload
      const anecdoteToChange = state.find(n => n.id === id)
      if (anecdoteToChange) {
        anecdoteToChange.votes++
      }
    },
    appendAnecdote(state, action){
      state.push(action.payload)
    },
    setNote(state,action){
      return action.payload
    }
  },
})

export const { createAnecdote, voteAnecdote, appendAnecdote } = anecdoteSlice.actions
const {setNote} = anecdoteSlice.actions
export {setNote}
export default anecdoteSlice.reducer

export const initializeAnecdote = ()=>{
  return async dispatch =>{
    const anecdotes = await modulo.getAll()
    dispatch(setNote(anecdotes))
  }
}

export const voteServer = content =>{
  return async dispatch =>{
    const votedAnecdote = {
      ...content,
      votes:content.votes + 1
    }

    const voteBackend = await modulo.updateVotes(votedAnecdote)
    dispatch(anecdoteSlice.actions.voteAnecdoteLocally(voteBackend.id))

  }

}

export const createAnecdotes = content =>{
  return async dispatch =>{
    const newAnecdote = await modulo.createNew(content)
    dispatch(appendAnecdote(newAnecdote))
  }
}
