import { useState } from "react";
import Form from "./components/Form.jsx";
import CV from "./components/CV.jsx";

export default function App() {
  const [isEditing, setIsEditing] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    setIsEditing(false);
  }

  function handleEdit() {
    setIsEditing(true);
  }

  return (
    <div>
      <h1>CV Application</h1>
      {isEditing ? (
        <Form onSubmit={handleSubmit} />
      ) : (
        <CV onClick={handleEdit} />
      )}
    </div>
  );
}
