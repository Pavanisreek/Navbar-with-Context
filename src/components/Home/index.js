// Write your code here
import ThemeContext from '../../context/ThemeContext'

import Navbar from '../Navbar'

import './index.css'

const Home = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const homeImage = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/home-dark-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/home-light-img.png'

      const headHome = isDarkTheme ? 'home-text-light' : 'home-text-dark'

      const home11 = isDarkTheme ? 'home-bg-dark' : 'home-bg-light'

      return (
        <div className={`home ${home11}`}>
          <Navbar />
          <div className="home1">
            <div className="home-container">
              <img src={homeImage} alt="home" className="image1" />
              <h1 className={`head1 ${headHome}`}>Home</h1>
            </div>
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default Home
