import "../styles/CV.css";

export default function CV({ onClick, cvData }) {
  return (
    <div className="cv">
      <div className="sheet">
        <header>
          <h2>{cvData.name}</h2>
          <p>{cvData.email}</p>
          <p>{cvData.phone}</p>
        </header>

        <section>
          <h3>Education</h3>
          <p className="title">{cvData.school}</p>
          <div className="dates">
            <p>{cvData.graduationDate}</p>
          </div>
          <p className="subtitle">{cvData.degree}</p>
        </section>

        <section>
          <h3>Experience</h3>
          <p className="title">{cvData.companyName}</p>
          <div className="dates">
            <p>{cvData.startDate}</p>
            <p>{cvData.endDate}</p>
          </div>
          <p className="subtitle">{cvData.positionTitle}</p>
          <p className="description">{cvData.responsibilities}</p>
        </section>
      </div>
      <button onClick={onClick}>Edit</button>
    </div>
  );
}
