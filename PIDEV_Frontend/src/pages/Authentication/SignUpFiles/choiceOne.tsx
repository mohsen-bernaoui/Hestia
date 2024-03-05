import React, { useState } from "react";
import { Link } from "react-router-dom";

const ChoiceOne: React.FC = () => {
    const [button1Color, setButton1Color] = useState("#C62828");
    const [button2Color, setButton2Color] = useState("#C62828");

    return (
        <>
        <div style={{ backgroundColor: "#cfd8dc", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "20px" }}>
            <div style={{ textAlign: "center" }}>
                <button
                    style={{
                        fontSize: "2rem",
                        padding: "20px",
                        margin: "20px",
                        border: "none",
                        borderRadius: "15px",
                        backgroundColor: button1Color,
                        color: "#fff",
                        cursor: "pointer",
                        width: "400px",
                        height: "300px",
                        transition: "background-color 0.3s"
                    }}
                    onMouseEnter={() => setButton1Color("#FF0000")}
                    onMouseLeave={() => setButton1Color("#C62828")}
                >
                    <Link to="/auth/signUp/Company" style={{ textDecoration: "none", color: "inherit" }}>Company</Link>
                </button>
                <button
                    style={{
                        fontSize: "2rem",
                        padding: "20px",
                        margin: "20px",
                        border: "none",
                        borderRadius: "15px",
                        backgroundColor: button2Color,
                        color: "#fff",
                        cursor: "pointer",
                        width: "400px",
                        height: "300px",
                        transition: "background-color 0.3s"
                    }}
                    onMouseEnter={() => setButton2Color("#FF0000")}
                    onMouseLeave={() => setButton2Color("#C62828")}
                >
                    <Link to="/auth/signup/university" style={{ textDecoration: "none", color: "inherit" }}>University</Link>
                </button>
            </div>
            <p style={{ marginTop: "20px", fontSize: "1.5rem", fontStyle: "italic" }}>Thank you for trusting us with your future.</p>
        </div>
        </>
    );

};

export default ChoiceOne;

