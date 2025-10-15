import { useDispatch } from 'react-redux'
import AnecditeList from './Componentes/AnecditeList'
import AnecdoteForm from './Componentes/AnecdoteForm'
import Filter from './Componentes/filter'
import NotificationDisplay from './Componentes/Notification'
import { useEffect } from 'react'
import { initializeAnecdote } from './reducer/anecdoteReducer'

const App = () => {
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(initializeAnecdote)
  })

  return (
    < div>
        <NotificationDisplay></NotificationDisplay>
    <h2>Anecdotes</h2>
    <Filter></Filter>
      <AnecditeList></AnecditeList>
      <AnecdoteForm></AnecdoteForm>
      </div>

  )
}

export default App