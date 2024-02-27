import React, { useState } from "react";
import { Link } from "react-router-dom";

const ChoiceOne: React.FC = () => {
    const [button1Color, setButton1Color] = useState("#3f51b5");
    const [button2Color, setButton2Color] = useState("#3f51b5");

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
                    onMouseEnter={() => setButton1Color("#303f9f")}
                    onMouseLeave={() => setButton1Color("#3f51b5")}
                >
                    <Link to="/auth/SignUpCompany" style={{ textDecoration: "none", color: "inherit" }}>Company</Link>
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
                    onMouseEnter={() => setButton2Color("#303f9f")}
                    onMouseLeave={() => setButton2Color("#3f51b5")}
                >
                    <Link to="/auth/SignUp" style={{ textDecoration: "none", color: "inherit" }}>University</Link>
                </button>
            </div>
            <p style={{ marginTop: "20px", fontSize: "1.5rem", fontStyle: "italic" }}>Thank you for trusting us with your future.</p>
        </div>
        </>
    );

};

export default ChoiceOne;
