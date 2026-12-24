import { useState } from "react";
import Form from "./components/Form.jsx";

export default function App() {
  const [isEditing, setIsEditing] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    setIsEditing(false);
  }

  return (
    <div>
      <h1>CV Application</h1>
      {isEditing ? <Form onSubmit={handleSubmit} /> : <p>CV goes here</p>}
    </div>
  );
}
