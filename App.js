import React from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";

import ProtectedRoute from "./components/ProtectedRoute";
import Chatbot from "./components/Chatbot";
import SmartTimeOptimization from "./pages/SmartTimeOptimization";

function App() {

    return (
        <>
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>

                            <Dashboard />

                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-event"
                    element={
                        <ProtectedRoute>

                            <AddEvent />

                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/smart-time"
                    element={
                        <ProtectedRoute>

                            <SmartTimeOptimization />

                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
        <Chatbot />
    </>

    );
}

export default App;