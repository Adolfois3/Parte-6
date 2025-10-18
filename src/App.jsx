import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import  { getAnecdotes, updateAnecdote} from './components/modulosQuery/queryGet'
import { useNotificationDispatch } from './components/useNotification'

const App = () => {
  const notificationDispatch = useNotificationDispatch()
  const handleVote = (anecdote) => {
    updateMutation.mutate({...anecdote, votes: anecdote.votes + 1})
    console.log("Votaste una nota")
          notificationDispatch({
        type:'SET',
        payload: `Votaste por: "${anecdote.content}"`
      })
      setTimeout(()=>{
        notificationDispatch({type:'CLEAR'})
      },5000)
  }
  const queryClient = useQueryClient()

  const updateMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: ()=>{
      queryClient.invalidateQueries({queryKey:['anecdote']})

    }
  })


  const result = useQuery({
    queryKey: ['anecdote'],
    queryFn: getAnecdotes,
    refetchOnWindowFocus: false
  })
   console.log(JSON.parse(JSON.stringify(result)))
   
   if(result.isLoading){
    return <div>Cargando contenido...</div>
   }
   if(result.isError){
    return <div>Anecdote service not available due to problems in server</div>
   }

  const anecdote = result.data

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdote.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App
