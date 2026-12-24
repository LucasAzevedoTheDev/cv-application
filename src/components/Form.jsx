import "../styles/Form.css";

export default function Form({onSubmit, cvData}) {
  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="sheet">
        <fieldset>
          <legend>General Information</legend>
          <div className="field wide">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" defaultValue={cvData.name} />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" defaultValue={cvData.email} />
          </div>

          <div className="field">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" defaultValue={cvData.phone} />
          </div>
        </fieldset>

        <fieldset>
          <legend>Educational Experience</legend>
          <div className="field">
            <label htmlFor="school">School Name</label>
            <input type="text" id="school" name="school" defaultValue={cvData.school} />
          </div>

          <div className="field">
            <label htmlFor="degree">Degree</label>
            <input type="text" id="degree" name="degree" defaultValue={cvData.degree} />
          </div>

          <div className="field">
            <label htmlFor="graduationDate">Graduation Date</label>
            <input type="date" id="graduationDate" name="graduationDate" defaultValue={cvData.graduationDate} />
          </div>
        </fieldset>

        <fieldset>
          <legend>Practical Experience</legend>
          <div className="field">
            <label htmlFor="companyName">Company Name</label>
            <input type="text" id="companyName" name="companyName" defaultValue={cvData.companyName} />
          </div>

          <div className="field">
            <label htmlFor="positionTitle">Position Title</label>
            <input type="text" id="positionTitle" name="positionTitle" defaultValue={cvData.positionTitle} />
          </div>

          <div className="field wide">
            <label htmlFor="responsibilities">Responsibilities</label>
            <textarea id="responsibilities" name="responsibilities" rows="5" defaultValue={cvData.responsibilities} />
          </div>

          <div className="field">
            <label htmlFor="startDate">Start Date</label>
            <input type="date" id="startDate" name="startDate" defaultValue={cvData.startDate} />
          </div>

          <div className="field">
            <label htmlFor="endDate">End Date</label>
            <input type="date" id="endDate" name="endDate" defaultValue={cvData.endDate} />
          </div>
        </fieldset>
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
