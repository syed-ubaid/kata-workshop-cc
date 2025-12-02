import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import './App.css'

function App() {
  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [3, 3, 3] }}>
        <Scene />
      </Canvas>
    </div>
  )
}

export default App
