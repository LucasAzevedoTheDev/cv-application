import { useState } from "react";
import Form from "./components/Form.jsx";
import CV from "./components/CV.jsx";

export default function App() {
  const [isEditing, setIsEditing] = useState(true);
  const [cvData, setCvData] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    setIsEditing(false);
    const data = Object.fromEntries(new FormData(event.target));
    setCvData(data);
  }

  function handleEdit() {
    setIsEditing(true);
  }

  return (
    <div>
      <h1>CV Application</h1>
      {isEditing ? (
        <Form onSubmit={handleSubmit} cvData={cvData} />
      ) : (
        <CV onClick={handleEdit} cvData={cvData} />
      )}
    </div>
  );
}
