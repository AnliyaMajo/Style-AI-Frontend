// import React, { useState } from "react";

// export default function Profession() {
//   const [professions, setProfessions] = useState([
//     "Student",
//     "Developer",
//     "Designer",
//     "Engineer",
//     "Entrepreneur",
//   ]);

//   const [selected, setSelected] = useState("");
//   const [customProfession, setCustomProfession] = useState("");

//   const addProfession = () => {
//     if (
//       customProfession.trim() !== "" &&
//       !professions.includes(customProfession)
//     ) {
//       setProfessions([...professions, customProfession]);
//       setSelected(customProfession);
//       setCustomProfession("");
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "black",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontFamily: "Arial, sans-serif",
//       }}
//     >
//       <div
//         style={{
//           background: "#E0E0E0",
//           padding: "40px",
//           borderRadius: "20px",
//           width: "450px",
//           textAlign: "center",
//         }}
//       >
//         <h2 style={{ marginBottom: "25px" }}>
//           Which profession describes you?
//         </h2>

//         {/* Circles */}
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "12px",
//             justifyContent: "center",
//             marginBottom: "25px",
//           }}
//         >
//           {professions.map((prof) => (
//             <div
//               key={prof}
//               onClick={() => setSelected(prof)}
//               style={{
//                 padding: "12px 18px",
//                 borderRadius: "50px",
//                 cursor: "pointer",
//                 background: selected === prof ? "black" : "white",
//                 color: selected === prof ? "white" : "black",
//                 border: "1px solid black",
//                 fontSize: "14px",
//               }}
//             >
//               {prof}
//             </div>
//           ))}
//         </div>

//         {/* Custom input */}
//         <div style={{ display: "flex", gap: "10px" }}>
//           <input
//             type="text"
//             placeholder="Add your profession"
//             value={customProfession}
//             onChange={(e) => setCustomProfession(e.target.value)}
//             style={{
//               flex: 1,
//               padding: "10px",
//               borderRadius: "8px",
//               border: "1px solid #ccc",
//             }}
//           />
//           <button
//             onClick={addProfession}
//             style={{
//               padding: "10px 16px",
//               borderRadius: "8px",
//               border: "none",
//               background: "black",
//               color: "white",
//               cursor: "pointer",
//             }}
//           >
//             Add
//           </button>
//         </div>

//         {selected && (
//           <p style={{ marginTop: "20px", fontSize: "14px" }}>
//             Selected: <strong>{selected}</strong>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setError("");

    // optional: save login info
    localStorage.setItem("userEmail", email);

    // 👉 GO TO PROFESSION PAGE
    navigate("/Profession");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "black",
      }}
    >
      <div
        style={{
          background: "#E0E0E0",
          padding: "50px",
          // borderRadius: "15px",
          width: "500px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px",border:"none" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px",border:"none" }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "25px",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}
