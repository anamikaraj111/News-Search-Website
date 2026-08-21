import React, { useState } from 'react';
import Cards from './Cards';
const NewsApp = () => {
    const [search, setSearch] = useState("india");
    const [articles, setArticles] = useState([]);
    const [newsData,setNewsData] = useState(null)
    const API_KEY = "b1555c52ba8d471c958e510d7529f6c4";
    const getData = async () => {
        try {
            const res = await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`)
            const jsonData = await res.json();
            console.log(jsonData.articles);
            setNewsData(jsonData.articles)

            if (jsonData.status === "error") {
                console.error(jsonData.message);
                return;
            }

            setArticles(jsonData.articles || []);
        } catch (err) {
            console.error("Fetch failed:", err);
        }
    }
    const handleInput = (event) => {
        setSearch(event.target.value);
    }
    return (
        <>
            <div>
                <nav className='navBar'>
                    <div>
                        <h1 className='head'> Trendy News
                        </h1>
                    </div>
                    <ul className='head2'>
                        <a> All News</a>
                        <a> Trending</a>
                    </ul>
                    <div className='inputs'>
                        <input type='text' placeholder="Search News" onChange={handleInput} className='news-search' />
                        <button
                            onClick={getData}
                            className='searchBtn'> Search</button>
                    </div>
                </nav>
                <div className='para2'>
                    <p> Stay Update with Trendy News ! </p>
                </div>
                <div className='categoryBtn'>
                    <button className='btn1'> Sports  </button>
                    <button className='btn1'> Politics </button>
                    <button className='btn1'>  Entertainment</button>
                    <button className='btn1'> Health</button>
                    <button className='btn1'>  Fitness</button>

                </div>
                <div>
                    {newsData && (
                        <Cards data={newsData} />
                    )}
                </div>
            </div>
        </>
    )
};
export default NewsApp;