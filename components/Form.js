 "use client";
import { useState } from "react";

const Form = () => {
  const [email, setEmail] = useState("");

  const handleClick = () => {
    alert(email);
  };

  return (
    <>
    <div className="container">
      <form className="content">
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
             placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
         <button onClick={handleClick}>OK</button>
      </form>
     
      </div>
    </>
  );
};

export default Form;
