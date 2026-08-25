import { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  render() {
    return (
      <>
        <div className='cont'>
        <h1>Kristian Carl Amosco</h1>
            <h2>Former Lead Guitarist of <span className='span-color'>Pneuma Secret</span>( <span className='span-color'>2021 Battle of the Band Champion</span>)</h2>
            <ol start={"A"}>
                <li>Birthday: Dec. 22, 2005</li>
                <li>Lived in balogo, Sorsogon</li>
            </ol>
        </div>
      </>
    );
  }
}

export default ContentRating;