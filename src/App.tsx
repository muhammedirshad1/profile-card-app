import './components/ProfileCard'
import ProfileCard from './components/ProfileCard'

function App() {

  return (
    <>
      <ProfileCard
      age={30}
      avatar='https://via.placeholder.com/100'
      bio='new bio'
      name='user1'
      />
    </>
  )
}

export default App
