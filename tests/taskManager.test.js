
const {
  addTask,
  completeTask,
  deleteTask,
  filterTasks,
  getProgress
} = require('../src/taskManager');

describe('Task Manager Tests', () => {
  let tasks;

  beforeEach(() => {
    tasks = [];
  });

  // 1. 할 일 추가 테스트
  test('새로운 할 일을 추가한다', () => {
    const result = addTask(tasks, '과제 제출');

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('과제 제출');
    expect(result[0].completed).toBe(false);
  });

  // 2. 할 일 완료 테스트
  test('할 일을 완료 처리한다', () => {
    tasks = addTask(tasks, '과제 제출');
    const result = completeTask(tasks, 1);

    expect(result[0].completed).toBe(true);
  });

  // 3. 할 일 삭제 테스트
  test('할 일을 삭제한다', () => {
    tasks = addTask(tasks, '과제 제출');
    const result = deleteTask(tasks, 1);

    expect(result).toHaveLength(0);
  });

  // 4. 상태별 검색 테스트
  test('완료된 할 일만 검색한다', () => {
    tasks = addTask(tasks, '과제 제출');
    tasks = addTask(tasks, '시험 공부');
    tasks = completeTask(tasks, 1);

    const result = filterTasks(tasks, true);

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('과제 제출');
  });

  // 5. 완료율 계산 테스트
  test('전체 할 일의 완료율을 계산한다', () => {
    tasks = addTask(tasks, '과제 제출');
    tasks = addTask(tasks, '시험 공부');
    tasks = completeTask(tasks, 1);

    expect(getProgress(tasks)).toBe(50);
  });
});

test('빈 제목으로 할 일을 추가하면 오류가 발생한다', () => {
  expect(() => addTask(tasks, ''))
    .toThrow('할 일 제목을 입력해야 합니다.');
});

test('공백만 있는 제목도 추가할 수 없다', () => {
  expect(() => addTask(tasks, '   '))
    .toThrow();
});

test('빈 목록의 완료율은 0이다', () => {
  expect(getProgress([])).toBe(0);
});

test('존재하지 않는 ID를 완료 처리해도 목록은 유지된다', () => {
  tasks = addTask(tasks, '과제 제출');

  const result = completeTask(tasks, 999);

  expect(result[0].completed).toBe(false);
});

test('존재하지 않는 ID를 삭제해도 목록은 유지된다', () => {
  tasks = addTask(tasks, '과제 제출');

  const result = deleteTask(tasks, 999);

  expect(result).toHaveLength(1);
});
