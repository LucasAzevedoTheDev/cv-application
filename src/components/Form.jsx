export default function Form() {
  return (
    <form>
      <fieldset>
        <legend>General Information</legend>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" />

        <label htmlFor="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" />
      </fieldset>
      <button type="submit">Submit</button>
    </form>
  );
}
