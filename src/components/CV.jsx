export default function CV({ onClick, cvData }) {
  return (
    <div>
      <h2>{cvData.name}</h2>
      <p>{cvData.email}</p>
      <p>{cvData.phone}</p>

      <section>
        <h3>Education</h3>
        <p>{cvData.school}</p>
        <p>{cvData.degree}</p>
        <p>{cvData.graduationDate}</p>
      </section>

      <section>
        <h3>Experience</h3>
        <p>{cvData.companyName}</p>
        <p>{cvData.positionTitle}</p>
        <p>{cvData.responsibilities}</p>
        <p>{cvData.startDate}</p>
        <p>{cvData.endDate}</p>
      </section>
      <button onClick={onClick}>Edit</button>
    </div>
  );
}
