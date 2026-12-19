import React from "react";
import "./App.css";
import { ThemeProvider } from "./providers/theme.provider";
import { BrowserRouter } from "react-router-dom";
import MainRouter from "./router";
import { FirestoreProvider } from "./providers/firestore-provider";
function App() {
  const themeProps = {
    color: {
      primary: "#FFFFFF",
      secondary: "#262626",
    },
  };

  return (
      <FirestoreProvider>
        <ThemeProvider {...themeProps}>
          <BrowserRouter>
            <MainRouter />
          </BrowserRouter>
        </ThemeProvider>
      </FirestoreProvider>
  );
}

export default App;
