import { useState } from "react";
import "./App.css";
import Navbar from "./component/Navbar";
import NewsBoard from "./component/NewsBoard";

function App() {
  const [category, setCategory] = useState("general");
  return (
    <>
      <Navbar setCategory={setCategory} />
      <NewsBoard category={category} />
    </>
  );
}

export default App;
