export default function Form({onSubmit, cvData}) {
  return (
    <form onSubmit={onSubmit}>
      <fieldset>
        <legend>General Information</legend>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" defaultValue={cvData.name}/>

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" defaultValue={cvData.email}/>

        <label htmlFor="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" defaultValue={cvData.phone}/>
      </fieldset>

      <fieldset>
        <legend>Educational Experience</legend>
        <label htmlFor="school">School Name</label>
        <input type="text" id="school" name="school" defaultValue={cvData.school}/>

        <label htmlFor="degree">Degree</label>
        <input type="text" id="degree" name="degree" defaultValue={cvData.degree}/>

        <label htmlFor="graduationDate">Graduation Date</label>
        <input type="date" id="graduationDate" name="graduationDate" defaultValue={cvData.graduationDate}/>
      </fieldset>

      <fieldset>
        <legend>Practical Experience</legend>
        <label htmlFor="companyName">Company Name</label>
        <input type="text" id="companyName" name="companyName" defaultValue={cvData.companyName}/>

        <label htmlFor="positionTitle">Position Title</label>
        <input type="text" id="positionTitle" name="positionTitle" defaultValue={cvData.positionTitle}/>

        <label htmlFor="responsibilities">Responsibilities</label>
        <textarea id="responsibilities" name="responsibilities" rows="5" defaultValue={cvData.responsibilities}/>

        <label htmlFor="startDate">Start Date</label>
        <input type="date" id="startDate" name="startDate" defaultValue={cvData.startDate}/>

        <label htmlFor="endDate">End Date</label>
        <input type="date" id="endDate" name="endDate" defaultValue={cvData.endDate}/>
      </fieldset>
      <button type="submit">Submit</button>
    </form>
  );
}
