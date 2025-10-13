
import {  useDispatch } from 'react-redux'
import { createAnecdote } from "../reducer/anecdoteReducer"
import { setNotification } from '../reducer/notificationReducer'



const AnecdoteForm = () => {

    const dispatch = useDispatch()

  const addAnecdote = (event)=>{
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    dispatch(createAnecdote(content))

    const notification = `Creaste la anecdota: '${content}'`
    dispatch(setNotification(notification, 5))
  }
  
  return(
        <form onSubmit={addAnecdote}>
          <h4>Create new anecdote</h4>
        <div><input name='anecdote' /></div>
        <button type='submit'>create</button>
      </form>
  )

}

export default AnecdoteForm
