import React from "react";

const ProfileCard = () => {
  // Custom-named object (not generic "user")
  const personaRecord = {
    fullName: "Amarnath Yadav",
    age: 20,
    occupationTag: "CSE Student"
  };

  // Unique logic: classify age group
  const deriveLifeStage = (years) => {
    if (years < 18) return "Teenager";
    if (years >= 18 && years < 30) return "Young Professional";
    if (years >= 30 && years < 50) return "Experienced Professional";
    return "Very Experienced Professional";
  };

  // Unique logic: dynamic color based on profession
  const assignThemeColor = (job) => {
    return job.toUpperCase().includes("STUDENT") ? "#4CAF50" : "#2196F3";
  };

  return (
    <div style={{
      border: "2px solid #ddd",
      padding: "20px",
      width: "300px",
      margin: "50px auto",
      borderRadius: "10px",
      textAlign: "center",
      backgroundColor: "#f9f9f9",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      
      <h2 style={{ color: assignThemeColor(personaRecord.occupationTag) }}>
        {personaRecord.fullName}
      </h2>

      <p><strong>Age:</strong> {personaRecord.age}</p>
      
      <p>
        <strong>Category:</strong> {deriveLifeStage(personaRecord.age)}
      </p>

      <p><strong>Profession:</strong> {personaRecord.occupationTag}</p>

    </div>
  );
};

export default ProfileCard;