import axios from "axios"

const baseUrl = 'http://localhost:3007/anecdotes'

const getAll = async ()=>{
    const respose =  await axios.get(baseUrl)
    return respose.data

}

const createNew = async(content)=>{
    const object = {content,votes: 0}
    const response = await axios.post(baseUrl, object)
    return response.data
}

const updateVotes = async(content)=>{
    const response = await axios.put(`${baseUrl}/${content.id}`, content)
    return response.data
}

export default {getAll, createNew, updateVotes}
