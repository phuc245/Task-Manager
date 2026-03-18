import React from 'react';

const Statistics = ({ tasks }) => {
  const validTasks = tasks.filter(task => task && task.status);
  const totalTasks = validTasks.length;
  const completedTasks = validTasks.filter(task => task.status === 'DONE').length;
  const overdueTasks = validTasks.filter(task => {
    if (!task.deadline || task.status === 'DONE') return false;
    return new Date(task.deadline) < new Date();
  }).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="statistics">
      <h2>Thống kê</h2>
      <p>Tổng số công việc: {totalTasks}</p>
      <p>Hoàn thành: {completedTasks}</p>
      <p>Đang làm: {pendingTasks}</p>
      <p>Quá hạn: {overdueTasks}</p>
    </div>
  );
};

export default Statistics;