import { useDispatch } from "react-redux"
import { setFilter } from "../reducer/filterReducer"


const Filter = () => {
          const dispatch = useDispatch()

     const handleChange = (event) => {
      
      const filterTerm = event.target.value
      dispatch(setFilter(filterTerm))
  }

  const style = {
    marginBottom: 10
  }
  return (
    <div style={style}>
      filter <input name="filter" onChange={handleChange} />
    </div>
  )
}

export default Filter
