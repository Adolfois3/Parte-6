import React, { useState } from 'react'

import { createStore} from 'redux'

const Statistic = ({props, name})=>{
  return(
    <>
    <p>{name} {props}</p>
    </>
  )
}
const Button = ({name,incrementar})=>{
  return(
    <button onClick={incrementar}>{name}</button>
  )
}
  const intialStore = {
    good:0,
    ok:0,
    bad:0
  }


const StoreRedux = (state = intialStore, action) => {
  console.log(action)
  switch (action.type){
    case 'GOOD':
    return {
      ...state,
      good: state.good + 1
    }
    case 'OK':
      return {
        ...state, 
        ok: state.ok + 1
      }
      case 'BAD':
      return {
        ...state,
        bad: state.bad + 1
      }
      case 'ZERO':
      return intialStore
      default: return state
  }
}
const store = createStore(StoreRedux)

export const App =  () => {
  const [reduxState, setReduxState] = useState(store.getState())

  store.subscribe(()=>{
    setReduxState(store.getState)
  })

  const {good, ok, bad} = reduxState
  return (
    <>
    <div>
      <h1>Give Feedback</h1>

      <Button incrementar={() => store.dispatch({type: 'GOOD'})}  name={"Good"}></Button>
      <Button incrementar={() => store.dispatch({type: 'OK'})}  name={"Ok"}></Button>
      <Button incrementar={() => store.dispatch({type: 'BAD'})}   name={"Bad"}></Button>
      <Button incrementar={() => store.dispatch({type: 'ZERO'})}   name={"Reset stats"}></Button>

      <h2>Statistics</h2>
      <Statistic name={'Good'} props={good}></Statistic>
      <Statistic name={'Ok'} props={ok}></Statistic>
      <Statistic name={'Bad'} props={bad}></Statistic>
      

    </div>
    </>

  )

}
