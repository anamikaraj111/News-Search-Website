import React from 'react';

const Cards = ({ data }) => {
    const readMore = (url) => {
        window.open(url, '_blank');
    };

    return (
        <>
             
            <div className='boxes'>
                {data && data.map((currItem, index) => {
                    return (
                        <div className='Card' key={index}>
                            <div>
                                <img src={currItem.urlToImage} alt={currItem.title} />
                            </div>
                            <div className='cardContent'>
                                <a className='title'>{currItem.title}</a>
                                <p>{currItem.description}</p>
                                <button onClick={() => readMore(currItem.url)}>Read More</button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
};

export default Cards;