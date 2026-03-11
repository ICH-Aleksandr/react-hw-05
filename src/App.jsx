import "./App.css"
import spotifyLogo from "./assets/spotify.svg"
import SocialGroup from "./components/socialGroup"

function App() {
  return (
    <div className="appContainer">
      <img className="logo" src={spotifyLogo} alt="Spotify logo" />

      <div className="content">
        <h1 className="slogan">Life is wasted on the living</h1>
        <span className="signIn">
          Sign in <br /> with
        </span>
        <SocialGroup />
      </div>
    </div>
  )
}

export default App
