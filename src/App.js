import React from "react";
import "./App.css";
import { ThemeProvider } from "./providers/theme.provider";
import { BrowserRouter } from "react-router-dom";
import MainRouter from "./router";
function App() {
  const themeProps = {
    color: {
      primary: "#FFFFFF",
      secondary: "#262626",
    },
  };

  return (
        <ThemeProvider {...themeProps}>
          <BrowserRouter>
            <MainRouter />
          </BrowserRouter>
        </ThemeProvider>
  );
}

export default App;
