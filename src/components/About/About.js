
import './About.css';

const About = () => {
  
  return (
      <div>
        <div className="about">
          
            <div  className="about-us-text-container">
              <h2 style={{color: 'red'}}>Our Commitment</h2>
              <h5 style={{color: 'white'}}>About Us</h5>
              
                <p>
                   At Scratch Kings, we make restoring your vehicle’s appearance easy, convenient, and stress-free. 
                   We offer professional mobile dent and scratch repair with same-day service, bringing our expertise directly to your home or office. 
                   We deliver guaranteed results or the repair is 100% free!
                   Best of all, we do not report to Carfax, helping you maintain your vehicle’s clean history.
                   <br /><br />
                   
                   Call now and experiance the convenience of our mobile service!

                </p>
            </div>

            <div className='about-why-us'>
              <h2 style={{marginBottom: '1.5rem'}}>WHY US?</h2>
              
              <div className='about-list-items'>
                <img style={{width: '45px'}}  src={(require('../../images/gold-check-mark.jpg'))} alt='gold check mark' />
                <h3>We Come To You</h3>   
              </div>
              <div className='about-list-items'>
                <img style={{width: '45px'}} src={(require('../../images/gold-check-mark.jpg'))} alt='gold check mark' />
                <h3>Same Day Service</h3>
              </div>
              <div className='about-list-items'>
                <img style={{width: '45px'}} src={(require('../../images/gold-check-mark.jpg'))} alt='gold check mark' />
                <h3>No Rental Needed</h3>
              </div>
              <div className='about-list-items'>
                <img style={{width: '45px'}} src={(require('../../images/gold-check-mark.jpg'))} alt='gold check mark' />
                <h3>Guaranteed Results</h3>
              </div>
              <div className='about-list-items'>
                <img style={{width: '45px'}} src={(require('../../images/gold-check-mark.jpg'))} alt='gold check mark' />
                <h3>No Carfax Report</h3>
              </div>
                              
                 
                 
                 
                 
              

              
              
            </div>

            
        </div>
    </div>


   
  )
}

export default About