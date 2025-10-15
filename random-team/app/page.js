"use client"

import { useState } from "react"
import TeamModal from "./components/team-modal"

export default function Home() {
  const [modalMode, setModalMode] = useState(null) // Track modal mode: 'create' or 'join'

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="flex flex-col items-center justify-center gap-8">
        <p className="text-lg text-gray-700 mb-4">방을 생성하거나 들어가세요?</p>

        <div className="flex gap-8 items-center">
          <button
            className="bg-gray-300 hover:bg-gray-400 px-8 py-4 text-lg font-medium transition-colors rounded-sm"
            onClick={() => setModalMode("create")} // Open modal in create mode
          >
            생성하기
          </button>

          <button
            className="bg-gray-300 hover:bg-gray-400 px-8 py-4 text-lg font-medium transition-colors rounded-sm"
            onClick={() => setModalMode("join")} // Open modal in join mode
          >
            접속하기
          </button>
        </div>
      </div>

      <TeamModal mode={modalMode} onClose={() => setModalMode(null)} />
    </main>
  )
}
// "use client"

// import { useState } from "react"
// import TeamModal from "./components/team-modal"

// export default function Home() {
//   const [modalMode, setModalMode] = useState(null)

//   return (
//     <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
//       <div className="flex flex-col items-center justify-center gap-8">
//         <p className="text-lg text-gray-700 mb-4">방을 생성하거나 들어가세요?</p>

//         <div className="flex gap-8 items-center">
//           <button
//             className="bg-gray-300 hover:bg-gray-400 px-8 py-4 text-lg font-medium transition-colors rounded-sm"
//             onClick={() => setModalMode("create")}
//           >
//             생성하기
//           </button>

//           <button
//             className="bg-gray-300 hover:bg-gray-400 px-8 py-4 text-lg font-medium transition-colors rounded-sm"
//             onClick={() => setModalMode("join")}
//           >
//             접속하기
//           </button>
//         </div>
//       </div>

//       <TeamModal mode={modalMode} onClose={() => setModalMode(null)} />
//     </main>
//   )
// }
