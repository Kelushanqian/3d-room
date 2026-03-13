// 相机控制
import { OrbitControls } from '@react-three/drei'
// 性能监控
import { Perf } from 'r3f-perf'
// 加载占位
import { Suspense } from 'react'
// 占位组件
import Placeholder from './Placeholder.jsx'

import Model from './Model.jsx'

export default function Experience()
{
    return <>
        {/* <Perf position="top-left" /> */}
        <OrbitControls
            makeDefault
            maxPolarAngle={Math.PI / 2}
            maxDistance={12}
        />

        <directionalLight position={ [ 1, 2, 3 ] } intensity={ 1.5 } />
        <hemisphereLight />

        {/* <mesh 
            receiveShadow 
            position-y={ - 1 } 
            rotation-x={ - Math.PI * 0.5 } 
            scale={ 6 }>
            <planeGeometry />
            <meshStandardMaterial color="#9e9e9e" />
        </mesh> */}

        <Suspense fallback={ <Placeholder /> }>
            <Model
                scale={ 0.1 }
                position={ [0, -1, 0] }
            />
        </Suspense>
    </>
}