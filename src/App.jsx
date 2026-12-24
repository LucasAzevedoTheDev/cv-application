import { useState } from "react";
import Form from "./components/Form.jsx";

export default function App() {
  const [isEditing, setIsEditing] = useState(true);

  return (
    <div>
      <h1>CV Application</h1>
      {isEditing ? <Form /> : <p>CV goes here</p>}
    </div>
  );
}
