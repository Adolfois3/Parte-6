import AnecditeList from './Componentes/AnecditeList'
import AnecdoteForm from './Componentes/AnecdoteForm'
import Filter from './Componentes/filter'
import NotificationDisplay from './Componentes/Notification'

const App = () => {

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