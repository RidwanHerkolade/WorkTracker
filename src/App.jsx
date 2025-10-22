import React from "react";
import Productivity from "./Component/ProductIvity/Productivity";
import { ContextProvider } from "./Component/Context/ContextProvider";
import "./App.css";
function App() {
  return (
    <>
      <ContextProvider>
        <Productivity />
      </ContextProvider>
    </>
  );
}

export default App;
