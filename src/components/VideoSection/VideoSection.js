import React from 'react';
import './/VideoSection.css';
// import ImageCarousel from '../carousel/imageCarousel'

const VideoSection = () => {
  return (
    <div className='VideoSection-container'>
      <div className='VideoSection-header'>THE REPAIR PROCESS</div>
        <div className='VideoSection-video-wrapper'>
              
              <video controls poster={require('../../images/2021-red-corvette-screenshot.png')}>
                <source className="VideoSection-video" src={require('../../videos/2021 red corvette.mp4')} type="video/mp4" />
              </video>
              
              
              <video controls poster={require('../../images/ferrari-screenshot.png')}>
                <source className="VideoSection-video" src={require('../../videos/ferrari-bumper.mp4')} type="video/mp4" />
              </video>
              <video controls poster={require('../../images/mercedes-ml-screenshot.png')}>
                <source className="VideoSection-video" src={require('../../videos/mercedes-ml.mp4')} type="video/mp4" />
              </video>
              <video controls poster={require('../../images/bmw-rims-screenshot.jpeg')}>
                <source className="VideoSection-video" src={require('../../videos/bmw-rims.mp4')} type="video/mp4" />
              </video>
        
        </div>
        <a href='/gallery'><p style={{marginTop: '1rem'}} className='click-here-btn'>CLICK FOR MORE VIDEOS</p></a>
    </div>
  )
}

export default VideoSection