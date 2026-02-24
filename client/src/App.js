import "./index.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import TeamPage from "./pages/TeamPage";
import MethodologyPage from "./pages/MethodologyPage";
import ExplorerPage from "./pages/ExplorerPage";
import { Box } from "@chakra-ui/react";

export default function App() {
    return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Box flex={1}>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/methodology" element={<MethodologyPage />} />
                    <Route path="/explorer" element={<ExplorerPage />} />
                </Routes>
            </Box>
            <Footer />
        </Box>
    );
}
