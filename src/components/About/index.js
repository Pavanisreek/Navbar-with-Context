// Write your code here
import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const About = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const aboutImage = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/about-dark-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/about-light-img.png'

      const heading = isDarkTheme ? 'light' : 'dark'

      const about11 = isDarkTheme ? 'about-bg-dark' : 'about-bg-light'

      return (
        <div className={`about ${about11}`}>
          <Navbar />
          <div className="about1">
            <div className="about-container">
              <img src={aboutImage} alt="about" className="image" />
              <h1 className={`head ${heading}`}>About</h1>
            </div>
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default About
