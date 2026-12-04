export function TasksNew() {
  return (
    <div>
      <h2>New task</h2>
      <form>
        <label>
          Name
          <input name="name" type="text" />
        </label>
        <label>
          Description
          <input name="description" type="text" />
        </label>
        <button type="submit">Add task</button>
      </form>
    </div>
  );
}