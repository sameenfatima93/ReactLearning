import Card from './component/card'


const App = () => {
  return (
    <div className="parent">
      <Card tital='unsha' age={25} img="https://images.unsplash.com/photo-1776334979940-b52b86e0e0b8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
      <Card tital='sameen' age={20} img="https://images.unsplash.com/photo-1738193450396-31b212c006f9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
      <Card tital='fatima' age={25} img="https://images.unsplash.com/photo-1758771816404-d4de53a775fc?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
      <Card tital='sahar' age={20} img="https://images.unsplash.com/photo-1775479718331-d96bdff51c2f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
    </div>
  )
}

export default App