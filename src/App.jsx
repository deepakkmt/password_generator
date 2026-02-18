import React from "react";
import { useState ,useEffect,useCallback,useRef} from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [Length, setLength] = useState(8);
  const [numberallowed, setNumberAllowed] = useState(false);
  const [characterallowed, setCharacterAllowed] = useState(false);
  const [password, setpassword] = useState("");
  const passwordRef = useRef(null);
  const passwordgenerateor=()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numberallowed){
      str+="0123456789";
    }
    if(characterallowed){
      str+="!@#$%^&*()-+";
    }
    for(let i=1;i<=Length;i++){
      let char=Math.floor(Math.random()*str.length);
      pass+=str.charAt(char);
    }
    setpassword(pass);
  }
  useEffect(() => {
    passwordgenerateor();
  }, [Length,numberallowed,characterallowed]);
  





  return (
    <>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md sm:max-w-lgrounded-2xl  p-6 sm:p-8 pl-8 pr-8 second">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center ">
            Password Generator
          </h1>

          {/* Input + Copy Button */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6 third">
            <input
              type="text"
              className="flex-1 border rounded-lg px-4 py-2 text-lg outline-none bg-white input"
              value={password}
              readOnly
              ref={passwordRef}

            />

            <button 
            
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-4 py-2 transition"
            onClick={() => {
              passwordRef.current.select();
              navigator.clipboard.writeText(password);
            
            }}>
              Copy
            </button>
          </div>

          {/* Controls Section */}
          <div className="space-y-4 fourth">
            {/* Range */}
            <div>
              <input
               type="range"
               className="w-1/3"
                value={Length} 
                onChange={(e) => setLength(e.target.value)} /> Length:{Length}
            </div>
          
            {/* Checkboxes */}
            <div className="flex items-center gap-3 five">
              <input
               type="checkbox"
                className="w-5 h-5"
                 id="22" 
                 checked={numberallowed} 
                 onChange={(e) => setNumberAllowed(e.target.checked)} />
              <label htmlFor="22" className="text-lg">
                Number
              </label>
            </div>

            <div 
               className="flex items-center gap-3 six">
              <input
               type="checkbox"
                className="w-5 h-5"
                 id="23"
                  checked={characterallowed} 
                  onChange={(e) => setCharacterAllowed(e.target.checked)} />
              <label htmlFor="23" className="text-lg">
                Character
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
