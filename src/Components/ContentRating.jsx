import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1,
        }));
      },
      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1,
        }));
      },
    };
  }

  render() {
    return (
      <>
        <div className='cont'>
          {/*
          <img src="src\Components\Kris.jpg" className='KrisIMG' alt="KriShan" />
          */}
          <div className='Text-Hov'>
            <h1>Kristian Carl D. Amosco (BSIT 3A)</h1>
          </div>
          <div className='content-rating'>
            <p id="reactInfo">
                React, a JavaScript library developed by Facebook, has revolutionized the landscape of front-end web development with its component-based architecture. It enables developers to break complex user interfaces into reusable, encapsulated components.
            </p>
            <div className='rating-buttons'>
              <button className="like-button" onClick={this.state.handleLike}>
                Like ({this.state.likes})
              </button>
              <button className="dislike-button" onClick={this.state.handleDislike}>
                Dislike ({this.state.dislikes})
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;