import './App.css'
import { Canvas } from '@react-three/fiber'
// 主组件
import Experience from './Experience.jsx'

function App() {

  return (
    <>
      <Canvas
        shadows
        camera={ {
            fov: 45,
            position: [ -1, 3, 6 ]
        } }
    >
        <Experience />
      </Canvas>
    </>
  )
}

export default App
