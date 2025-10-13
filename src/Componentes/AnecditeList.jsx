import { useSelector, useDispatch } from 'react-redux'
import { voteAnecdote } from '../reducer/anecdoteReducer'
import { useMemo } from 'react'
import { setNotification } from '../reducer/notificationReducer'

const AnecditeList = () => {
  const anecdotes = useSelector(state => state.anecdotes)
  const filter = useSelector(state => state.filter)
      const dispatch = useDispatch()
    

      const filterAndSort = useMemo(()=>{
       return  [...anecdotes]
      .filter(anecdote =>
        anecdote.content.toLowerCase().includes(filter.toLowerCase())
      )
      .sort((a,b)=> b.votes - a.votes)

      },[anecdotes, filter]) 
      const vote = (anecdote)=>{
        dispatch(voteAnecdote(anecdote.id))

        const content = `Votaste: ${anecdote.content}`
        dispatch(setNotification(content, 5))
      }


      return(
            <div>
      {filterAndSort.map(anecdote =>
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote)}>vote</button>
          </div>
        </div>
      )}
    </div>
      )

}

export default AnecditeList
