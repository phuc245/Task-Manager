import React from 'react';

function DeadlineAlert({ tasks }) {
  const currentDate = new Date();
  const alertThreshold = 2; // days

  const upcomingDeadlines = tasks.filter(task => {
    if (!task || !task.deadline) return false;
    const deadlineDate = new Date(task.deadline);
    const timeDiff = (deadlineDate - currentDate) / (1000 * 3600 * 24);
    return timeDiff >= 0 && timeDiff <= alertThreshold && task.status !== "DONE";
  });

  const overdueTasks = tasks.filter(task => {
    if (!task || !task.deadline) return false;
    const deadlineDate = new Date(task.deadline);
    return deadlineDate < currentDate && task.status !== "DONE";
  });

  return (
    <div>
      {upcomingDeadlines.length > 0 && (
        <div className="deadline-alert alert-warning">
          <h2>Công việc sắp đến hạn</h2>
          <ul>
            {upcomingDeadlines.map(task => (
              <li key={task.id}>{task.title} (Deadline: {task.deadline})</li>
            ))}
          </ul>
        </div>
      )}
      {overdueTasks.length > 0 && (
        <div className="deadline-alert alert-danger">
          <h2>Công việc quá hạn</h2>
          <ul>
            {overdueTasks.map(task => (
              <li key={task.id}>{task.title} (Deadline: {task.deadline})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DeadlineAlert;