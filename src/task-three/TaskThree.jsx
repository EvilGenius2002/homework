import React, {useEffect, useState} from 'react';
import './TaskThree.css';

// функция для получения данных с Mock API


function useApi(){
    const [ data, setData ] = useState(null)
    const [ loading, setLoading ] = useState(false)
    const [ error, setError ] = useState(null)
    const [ posts, setPosts ] = useState([]);

    const fetchData = async (search) => {
        setLoading(true)
        console.log("searching " + `https://jsonplaceholder.typicode.com/posts?search=${search}`)
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?search=${search}`);
        setPosts(await response.json())
        setLoading(false)
    }

    function debounce(fun, ms) {
        console.log("Debounce")
        let timeout
        return function() {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                fun.apply(this, arguments)
            }, ms)
        }
    }

    const bouncedFetchData = debounce(fetchData, 500)

    async function setSearch(search){
        bouncedFetchData(search)
    }

    
    return {data, loading, error, setSearch, posts}

}

export default function TaskThree() {

    const {data, loading, error, setSearch, posts} = useApi()

    console.log(posts)

    return (
        <div className="TaskThree">
            <input type="text" onChange={(event) => setSearch(event.target.value)} placeholder="Search posts"/>
            <h1>Posts</h1>
            {loading ? "Loading" : <ul>
                {posts.map(item => <li key={item.id}>{item.title}</li>)}
            </ul>}
        </div>
    )
}