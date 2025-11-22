import { useState } from "react";
import Header from "./components/Header.jsx";
import UserCards from "./components/UserCards.jsx";

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = {name, email, password};

    setUsers([...users, user]);
    setName('');
    setEmail('');
    setPassword('');
    console.log(users);
  }

  return (
    <>
      <Header name={"ERICK LAYUG"} />
      <div className="flex gap-10 px-10 mt-10">

        <form onSubmit={handleSubmit} className="w-1/2 bg-white p-6 rounded-xl shadow-lg border border-pink-300">
          <h2 className="text-pink-700 font-bold text-2xl mb-5">Enter Your Details</h2>

          <div className="flex flex-col gap-5">
            <input
              className="border-2 border-pink-500 rounded-lg p-2 font-bold tracking-widest"
              type="text"
              placeholder="Type your name here"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="border-2 border-pink-500 rounded-lg p-2 font-bold tracking-widest"
              type="text"
              placeholder="Type your email here"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="border-2 border-pink-500 rounded-lg p-2 font-bold tracking-widest"
              type="text"
              placeholder="Type your password here"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="border-2 p-3 mt-4 rounded-2xl border-pink-500 bg-pink-600 text-white text-2xl tracking-widest font-bold">SUBMIT</button>
          </div>
        </form>

        <div className="w-1/2 bg-pink-100 p-6 rounded-xl shadow-lg border border-pink-300">
          <h2 className="text-pink-700 font-bold text-2xl mb-5">Your Output</h2>
          <UserCards users={users}/>
        </div>
      </div>
    </>
  );
}

export default App;
