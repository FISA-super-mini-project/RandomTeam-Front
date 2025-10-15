"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function TeamModal({ mode, onClose }) {
  const [teamName, setTeamName] = useState("")
  const [teamId, setTeamId] = useState("")
  const router = useRouter()

  // ✅ 방 생성
  const handleCreate = async () => {
    if (!teamName.trim()) {
      alert("팀명을 입력해주세요")
      return
    }

    try {
      const response = await fetch("/api/room/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamName }),
      })

      if (response.ok) {
        const data = await response.json()
        router.push(`/create?id=${data.teamId}&name=${encodeURIComponent(teamName)}`)
      } else {
        alert("방 생성에 실패했습니다.")
      }
    } catch (error) {
      console.error("Failed to create room:", error)
    }
  }

  // ✅ 방 접속
  const handleJoin = async () => {
    if (!teamId.trim()) {
      alert("팀 아이디를 입력해주세요")
      return
    }

    try {
      const response = await fetch(`/api/room?id=${teamId}`)
      if (response.ok) {
        const data = await response.json()
        router.push(`/room/create?id=${data.teamId}&name=${encodeURIComponent(data.teamName)}`)
      } else {
        alert("존재하지 않는 방입니다.")
      }
    } catch (error) {
      console.error("Failed to join room:", error)
    }
  }

  if (!mode) return null

  return (
    <div className="fixed inset-0 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h2 className="text-xl font-bold mb-6 text-center">
          {mode === "create" ? "방 생성하기" : "방 접속하기"}
        </h2>

        <div className="space-y-4">
          {mode === "create" ? (
            <div>
              <label className="text-sm text-gray-700 block mb-2">방 이름</label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="방 이름을 입력하세요"
                className="w-full bg-gray-100 border border-gray-300 px-4 py-3 text-sm rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
          ) : (
            <div>
              <label className="text-sm text-gray-700 block mb-2">방 ID</label>
              <input
                type="text"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                placeholder="방 아이디를 입력하세요"
                className="w-full bg-gray-100 border border-gray-300 px-4 py-3 text-sm rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-300 hover:bg-gray-400 py-3 text-sm font-medium rounded"
            >
              취소
            </button>
            <button
              onClick={mode === "create" ? handleCreate : handleJoin}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 text-sm font-medium rounded"
            >
              {mode === "create" ? "생성하기" : "접속하기"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
// "use client"

// import { useState } from "react"
// import { useRouter } from "next/navigation"

// export default function TeamModal({ mode, onClose }) {
//   const [teamName, setTeamName] = useState("")
//   const [teamId, setTeamId] = useState("")
//   const router = useRouter()

//   // ✅ 방 생성 (목 데이터)
//   const handleCreate = () => {
//     if (!teamName.trim()) return alert("팀명을 입력해주세요")

//     const mockTeamId = Math.random().toString(36).substring(2, 10).toUpperCase()
//     console.log("MOCK create:", teamName, mockTeamId)
    
//     router.push(`/room?id=${mockTeamId}&name=${encodeURIComponent(teamName)}`)
//   }

//   // ✅ 방 접속 (목 데이터)
//   const handleJoin = () => {
//     if (!teamId.trim()) return alert("팀 ID를 입력해주세요")

//     const mockTeamName = "목데이터 팀"
//     console.log("MOCK join:", teamId)

//     router.push(`/room?id=${teamId}&name=${encodeURIComponent(mockTeamName)}`)
//   }

//   if (!mode) return null

//   return (
//     <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
//       <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
//         <h2 className="text-xl font-bold mb-6 text-center">
//           {mode === "create" ? "방 생성하기" : "방 접속하기"}
//         </h2>

//         {mode === "create" ? (
//           <div>
//             <label className="text-sm text-gray-700 block mb-2">방 이름</label>
//             <input
//               type="text"
//               value={teamName}
//               onChange={(e) => setTeamName(e.target.value)}
//               placeholder="방 이름 입력"
//               className="w-full bg-gray-100 border border-gray-300 px-4 py-3 text-sm rounded"
//             />
//           </div>
//         ) : (
//           <div>
//             <label className="text-sm text-gray-700 block mb-2">방 ID</label>
//             <input
//               type="text"
//               value={teamId}
//               onChange={(e) => setTeamId(e.target.value)}
//               placeholder="방 아이디 입력"
//               className="w-full bg-gray-100 border border-gray-300 px-4 py-3 text-sm rounded"
//             />
//           </div>
//         )}

//         <div className="flex gap-3 mt-6">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-300 hover:bg-gray-400 py-3 text-sm font-medium rounded"
//           >
//             취소
//           </button>
//           <button
//             onClick={mode === "create" ? handleCreate : handleJoin}
//             className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 text-sm font-medium rounded"
//           >
//             {mode === "create" ? "생성하기" : "접속하기"}
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }
