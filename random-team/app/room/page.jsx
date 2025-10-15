"use client"

import { useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"

export default function RoomPage() {
  const params = useSearchParams()
  const router = useRouter()
  const roomId = params.get("id")
  const roomName = params.get("name")

  const [members, setMembers] = useState("")
  const [teamSize, setTeamSize] = useState("")
  const [result, setResult] = useState([])

  const handleRandom = async () => {
    if (!members.trim() || !teamSize) {
      alert("이름과 팀당 인원수를 모두 입력해주세요")
      return
    }

    try {
      const res = await fetch("/api/room/random", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ members, teamSize }),
      })

      if (res.ok) {
        const data = await res.json()
        const shuffled = data.members.split(",")
        const size = parseInt(data.teamSize, 10)
        const teams = []

        for (let i = 0; i < shuffled.length; i += size) {
          teams.push(shuffled.slice(i, i + size))
        }
        setResult(teams)
      } else {
        alert("랜덤 배치 실패")
      }
    } catch (err) {
      console.error("Error:", err)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <div className="w-full max-w-lg bg-white p-8 rounded shadow-md">
        <h2 className="text-xl font-bold text-center mb-4">방 이름: {roomName}</h2>
        <p className="text-center text-gray-600 mb-6">방 ID: {roomId}</p>
        <p className="text-center text-gray-600 mb-6">아이디를 저장해야 나중에 조회가능합니다.</p>

        <button
          onClick={() => router.push("/")}
          className="mb-6 px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded font-medium"
        >
          홈으로 돌아가기
        </button>

        <label className="block text-sm mb-2">참여자 이름 (쉼표로 구분)</label>
        <input
          type="text"
          value={members}
          onChange={(e) => setMembers(e.target.value)}
          placeholder="예: 효정,민서,정복, 현정"
          className="w-full border border-gray-300 px-4 py-3 rounded mb-4"
        />

        <label className="block text-sm mb-2">팀당 인원수</label>
        <input
          type="number"
          value={teamSize}
          onChange={(e) => setTeamSize(e.target.value)}
          placeholder="예: 2"
          className="w-full border border-gray-300 px-4 py-3 rounded mb-4"
        />

        <button
          onClick={handleRandom}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded font-medium"
        >
          랜덤 배치
        </button>

        {result.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">랜덤 팀 결과</h3>
            {result.map((team, i) => (
              <div key={i} className="border border-gray-300 rounded p-3 mb-2">
                <p className="font-medium">팀 {i + 1}</p>
                <p className="text-gray-600">{team.join(", ")}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
// "use client";

// import { useState } from "react";
// import { useSearchParams, useRouter } from "next/navigation";

// export default function RoomPage() {
//   const params = useSearchParams();
//   const router = useRouter();
//   const roomId = params.get("id");
//   const roomName = params.get("name");

//   const [members, setMembers] = useState("");
//   const [teamSize, setTeamSize] = useState("");
//   const [result, setResult] = useState([]);

//   // ✅ 랜덤 배치 (모킹)
//   const handleRandom = () => {
//     if (!members.trim() || !teamSize)
//       return alert("이름과 팀당 인원수를 모두 입력해주세요");

//     const names = members.split(",").map((n) => n.trim());
//     const shuffled = names.sort(() => Math.random() - 0.5);
//     const size = parseInt(teamSize, 10);
//     const teams = [];

//     for (let i = 0; i < shuffled.length; i += size) {
//       teams.push(shuffled.slice(i, i + size));
//     }

//     setResult(teams);
//   };

//   return (
//     <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
//       <div className="w-full max-w-lg bg-white p-8 rounded shadow-md">
//         <h2 className="text-xl font-bold text-center mb-4">
//           방 이름: {roomName}
//         </h2>
//         <p className="text-center text-gray-600 mb-6">방 ID: {roomId}</p>

//         <button
//           onClick={() => router.push("/")}
//           className="mb-6 px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded font-medium"
//         >
//           홈으로 돌아가기
//         </button>

//         <label className="block text-sm mb-2">참여자 이름 (쉼표로 구분)</label>
//         <input
//           type="text"
//           value={members}
//           onChange={(e) => setMembers(e.target.value)}
//           placeholder="예: 효정,민서,정복"
//           className="w-full border border-gray-300 px-4 py-3 rounded mb-4"
//         />

//         <label className="block text-sm mb-2">팀당 인원수</label>
//         <input
//           type="number"
//           value={teamSize}
//           onChange={(e) => setTeamSize(e.target.value)}
//           placeholder="예: 2"
//           className="w-full border border-gray-300 px-4 py-3 rounded mb-4"
//         />

//         <button
//           onClick={handleRandom}
//           className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded font-medium"
//         >
//           랜덤 배치
//         </button>

//         {result.length > 0 && (
//           <div className="mt-6">
//             <h3 className="text-lg font-semibold mb-4">랜덤 팀 결과</h3>
//             {result.map((team, i) => (
//               <div key={i} className="border border-gray-300 rounded p-3 mb-2">
//                 <p className="font-medium">팀 {i + 1}</p>
//                 <p className="text-gray-600">{team.join(", ")}</p>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }
