import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import SessionA from "./SessionA";
import { sessionA } from "./services/apis";

import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducer";

const LegacyApp = sessionA ? null : React.lazy(() => import("./App"));

const store = configureStore({
  reducer: rootReducer,
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        {sessionA ? <SessionA /> : (
          <React.Suspense fallback={<p role="status">Loading StudyNotion</p>}>
            <LegacyApp />
          </React.Suspense>
        )}
        <Toaster />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
