export default function CV({ onClick, cvData }) {
  return (
    <div>
      <h2>{cvData.name}</h2>
      <button onClick={onClick}>Edit</button>
    </div>
  );
}
