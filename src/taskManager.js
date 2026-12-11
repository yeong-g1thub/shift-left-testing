
// 1. 할 일 추가
function addTask(tasks, title) {
  if (!title || !title.trim()) {
    throw new Error('할 일 제목을 입력해야 합니다.');
  }

  return [
    ...tasks,
    {
      id: tasks.length
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1,
      title: title.trim(),
      completed: false
    }
  ];
}

// 2. 할 일 완료 처리
function completeTask(tasks, id) {
  return tasks.map(task =>
    task.id === id
      ? { ...task, completed: true }
      : task
  );
}

// 3. 할 일 삭제
function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

// 4. 완료 상태별 검색
function filterTasks(tasks, completed) {
  return tasks.filter(
    task => task.completed === completed
  );
}

// 5. 전체 완료율 계산
function getProgress(tasks) {
  if (tasks.length === 0) {
    return 0;
  }

  const completedCount =
    tasks.filter(task => task.completed).length;

  return Math.round(
    (completedCount / tasks.length) * 100
  );
}

module.exports = {
  addTask,
  completeTask,
  deleteTask,
  filterTasks,
  getProgress
};
