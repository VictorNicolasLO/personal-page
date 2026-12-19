import React from "react";
import "./App.css";
import { ThemeProvider } from "./providers/theme.provider";
import { BrowserRouter } from "react-router-dom";
import MainRouter from "./router";
import { AppStatusProvider } from "./providers/app-status.provider";
import { FirestoreProvider } from "./providers/firestore-provider";
function App() {
  const themeProps = {
    color: {
      primary: "#FFFFFF",
      secondary: "#262626",
    },
  };

  return (
    <AppStatusProvider>
      <FirestoreProvider>
        <ThemeProvider {...themeProps}>
          <BrowserRouter>
            <MainRouter />
          </BrowserRouter>
        </ThemeProvider>
      </FirestoreProvider>
    </AppStatusProvider>
  );
}

export default App;
