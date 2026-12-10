export function TasksIndex(props) {
  return (
    <div>
      <h1>My tasks ({props.tasksProp.length})</h1>
      {props.tasksProp.map((task) => {
        let statusText;
        if (task.done) {
          statusText = "Done";
        } else {
          statusText = "Not Done";
        }
        return (
      <div key={task.id} className="card">
        <h2>{task.name}</h2>
        <p>{task.description}</p>
        <p>{task.done}</p>
        <p>{statusText}</p>
      </div>
        );
      })}
    </div>
  );
}