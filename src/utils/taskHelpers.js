import { format } from 'date-fns';

export const calculateStatistics = (tasks) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'DONE').length;
  const pendingTasks = totalTasks - completedTasks;

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
  };
};

export const filterTasksByStatus = (tasks, status) => {
  if (status === 'ALL') return tasks;
  return tasks.filter(task => task.status === status);
};

export const formatDeadline = (deadline) => {
  if (!deadline) return 'No deadline';
  return format(new Date(deadline), 'dd/MM/yyyy');
};

export const isDeadlineApproaching = (deadline) => {
  if (!deadline) return false;
  const deadlineDate = new Date(deadline);
  const today = new Date();
  const timeDifference = deadlineDate - today;
  const oneDayInMilliseconds = 24 * 60 * 60 * 1000;

  return timeDifference > 0 && timeDifference <= oneDayInMilliseconds;
};