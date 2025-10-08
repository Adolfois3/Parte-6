import { useSelector, useDispatch } from 'react-redux'
import { votes } from '../reducer/anecdoteReducer'

const AnecditeList = () => {
      const anecdotes = useSelector(state => state)
      const dispatch = useDispatch()
    
      const vote = (id) => {
        console.log('vote', id)
        dispatch(votes(id))
      }
      return(
            <div>
      <h2>Anecdotes</h2>
      {anecdotes.map(anecdote =>
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
          </div>
        </div>
      )}
    </div>
      )

}

export default AnecditeList
