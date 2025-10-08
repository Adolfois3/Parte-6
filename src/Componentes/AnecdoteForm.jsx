import actionCreation from "../reducer/actionCreation"
import {  useDispatch } from 'react-redux'



const AnecdoteForm = () => {

    const dispatch = useDispatch()

  const addAnecdote = (event)=>{
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    dispatch(actionCreation(content))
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
