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
    case 'Ok':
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

export default StoreRedux
