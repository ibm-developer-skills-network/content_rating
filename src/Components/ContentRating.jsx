import { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  render() {
    return (
      <>
        <div className='cont'>
          <img src="src\Components\Kris.jpg" className= 'KrisIMG' alt="KriShan"/>
            <div className='Text-Hov'>
              <h1>Kristian Carl D. Amosco (BSIT 3A)</h1></div>
              <h2 className='Descrip'> - Former Lead Guitarist of <span className='span-color'>Pneuma Secret </span>( <span className='span-color'>2021 Battle of the Band Champion</span>)</h2>
              <ol>
                  <li>Birthday: Dec. 22, 2005</li>
                  <li>Lived in Balogo, Sorsogon</li>
              </ol>
            
        </div>
      </>
    );
  }
}

export default ContentRating;