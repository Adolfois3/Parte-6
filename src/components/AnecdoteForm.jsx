import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'

import {createAnecdote} from './modulosQuery/queryGet'
import { useNotificationDispatch } from './useNotification'

const AnecdoteForm = () => {


  const queryClient = useQueryClient()

  const notificationDispatch = useNotificationDispatch()

    const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdote'])
      queryClient.setQueryData(['anecdote'], anecdotes.concat(newAnecdote))

      notificationDispatch({
        type:'SET',
        payload: `Anecdota creada: "${newAnecdote.content}"`
      })
      setTimeout(()=>{
        notificationDispatch({type:'CLEAR'})
      },5000)
    },


    onError: (error)=>{
      let message = "Error al crear la anecdota verificando servidor"
      if(error.response && error.response.status === 400){
        message = "ERROR 400: El servidor rechazó los datos enviados (Bad Request)"
      }
      notificationDispatch({
            type: 'SET',
            payload: message
        });
        setTimeout(() => {
            notificationDispatch({ type: 'CLEAR' })
        }, 8000);
    }
  })

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value.trim()
    event.target.anecdote.value = ''
      const id = Date.now().toString()
    console.log(newAnecdoteMutation)
    if(content.length < 5){
      notificationDispatch({
        type:'SET',
        payload: `ERROR: El contenido es muy corto. Mínimo 5 caracteres.`
      })
      setTimeout(()=>{
        notificationDispatch({type:'CLEAR'})
      },5000)
      return
    }
    newAnecdoteMutation.mutate({content:content, votes:0,})
    
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
