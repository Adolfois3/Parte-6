    const getId = () => (100000 * Math.random()).toFixed(0)

const actionCreation = (content) => {
    return{
        type:'NEW-ANECDOTE',
        payload:{
            content,
            id: getId,
            votes: 0
        }

    }
}

export default actionCreation
