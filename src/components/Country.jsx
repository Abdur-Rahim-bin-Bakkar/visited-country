import React from 'react';

const Country = ({ count }) => {
    return (
        <div className='card bg-base-200 shadow-lg p-2'>
            {/* <figure> */}
            <img src={count.flags.flags.png} alt={count.flags.flags.alt} className='rounded' />
            {/* </figure> */}
            <div className="card-body">
                <h3 className='card-title'>{count.name.common}</h3>
                <p>Population: <b>{count.population.population} {count.population.population > 100000 ? "Big Population" : 'Small Population'}   </b></p>
                <p>Country Area: <b>{count.area.area} {count.area.area > 300000 ? "Big Area" : "Small Area"}</b> </p>
                <p>Continents: <b>{count.continents.continents}</b></p>
                <p>Region <b>{count.region.region}</b></p>
                <b>CCA3: {count.cca3.cca3}</b>
                <b>Languages:</b>
                <ol className='line-clamp-3'>
                    {
                        Object.values(count.languages.languages).map((lang,i) => {
                            return (
                                <li key={i}>{lang}</li>
                            )
                        })
                    }
                </ol>
                <ol>
                    <li><b>Capital</b>:</li>
                    {
                        count.capital.capital.map(cap=><li>{cap}</li>)
                    }
                </ol>
                <p>
                    {
                       Object.values(count.currencies.currencies).map(crr=>{
                           return(
                             Object.values(crr).map((c,i)=>{
                                return <b key={i}> {c}</b>
                            })
                           )
                       })
                    }
                </p>
            </div>
        </div>
    );
};

export default Country;