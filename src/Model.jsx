import { useGLTF } from '@react-three/drei'

export default function Model(props) {
  const model = useGLTF('/models/room.glb')

  return <primitive 
            object={ model.scene } 
            position-y={ -1 }
            scale={[0.3, 0.3, 0.3]}
            rotation={[0, -Math.PI/2, 0]}
        />
}

useGLTF.preload('/models/room.glb')