import React, { use } from 'react';
import Country from './Country';

const Countrys = ({ dataFtechCountry }) => {
    const readyToUsedataFtechCountry = use(dataFtechCountry);
    // console.log(readyToUsedataFtechCountry.countries)
    return (
        <div className='grid md:grid-cols-3 gap-4 p-4'>
            {
                readyToUsedataFtechCountry.countries.map((count,i) => {
                    return(
                        <Country key={i} count={count}></Country>
                    )
                })
            }
        </div >
    );
};

export default Countrys;