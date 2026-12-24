export default function Form({onSubmit}) {
  return (
    <form onSubmit={onSubmit}>
      <fieldset>
        <legend>General Information</legend>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" />

        <label htmlFor="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" />
      </fieldset>

      <fieldset>
        <legend>Educational Experience</legend>
        <label htmlFor="school">School Name</label>
        <input type="text" id="school" name="school" />

        <label htmlFor="degree">Degree</label>
        <input type="text" id="degree" name="degree" />

        <label htmlFor="graduationDate">Graduation Date</label>
        <input type="date" id="graduationDate" name="graduationDate" />
      </fieldset>

      <fieldset>
        <legend>Practical Experience</legend>
        <label htmlFor="companyName">Company Name</label>
        <input type="text" id="companyName" name="companyName" />

        <label htmlFor="positionTitle">Position Title</label>
        <input type="text" id="positionTitle" name="positionTitle" />

        <label htmlFor="responsibilities">Responsibilities</label>
        <textarea id="responsibilities" name="responsibilities" rows="5"/>

        <label htmlFor="startDate">Start Date</label>
        <input type="date" id="startDate" name="startDate" />

        <label htmlFor="endDate">End Date</label>
        <input type="date" id="endDate" name="endDate" />
      </fieldset>
      <button type="submit">Submit</button>
    </form>
  );
}
