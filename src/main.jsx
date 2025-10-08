
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { createStore } from 'redux'
import reducer from './reducer/anecdoteReducer.js'

const store = createStore(reducer)

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
    <App />
    </Provider>
)
