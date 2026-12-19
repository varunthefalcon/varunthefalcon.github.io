import React, { Component } from 'react';
import varunLogo from '../assets/media/sasuke.jpg';
import { Link } from 'react-router-dom'

// const googleplus = "https://plus.google.com/+VarunSFalcon";
const github = "https://github.com/varunthefalcon";
const linkedin = "https://www.linkedin.com/in/varun-thefalcon";
// const facebook = "https://www.facebook.com/varunthefalcon";

class Left extends Component {

  handlesurprise = () => {
    alert("Thank you for visiting !!!!");
  }

  render() {
    return (
      <div className="center-align falconLeft">
        <div className= "falconLeftContent">
            <img className="falconLogo hoverable circle" src={varunLogo } alt="" />
            <div link="white" className= "falconLeftCareerContent ">
             <h4  className="links"><Link style={{color:"#fff"}}  to="/timeline">My Timeline</Link></h4>
              <h4 className="links" ><Link style={{color:"#fff"}} to="/project">Projects</Link></h4>
            </div>
            <div >
            <a target="_blank" rel="noopener noreferrer" href={github} aria-label="GitHub"><span className="fa fa-github-square fa-2x socialMedia links" aria-hidden="true" /> </a>
            <a target="_blank" rel="noopener noreferrer" href={linkedin} aria-label="LinkedIn"><span className="fa fa-linkedin-square fa-2x socialMedia links" aria-hidden="true" /> </a>
            <a onClick ={ this.handlesurprise } aria-label="Say hello"><span className="fa fa-address-book fa-2x socialMedia links" aria-hidden="true" /> </a>
            </div>
            </div>
      </div>
    );
  }
}

export default Left;
