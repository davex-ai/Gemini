import MainPage from './MainPage'
import Sidebar from './Sidebar'

const App = () => {
  return (
    <>
    <Sidebar onNewChat={clearMessages} /> //bug here
    <MainPage/>
    </>
  )
}

export default App