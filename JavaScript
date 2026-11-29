// 타이머 기본 기능 (25분)
let timeLeft = 25 * 60;
let timerId = null;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');

function updateTimerDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

startBtn.addEventListener('click', () => {
  if (timerId !== null) return; // 이미 실행 중이면 무시

  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimerDisplay();
    } else {
      clearInterval(timerId);
      timerId = null;
      alert('타이머가 종료되었습니다!');
    }
  }, 1000);
});

// 할 일 추가 기본 기능
const todoInput = document.getElementById('todo-text');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (text === '') return;

  const li = document.createElement('li');
  li.textContent = text;
  todoList.appendChild(li);

  todoInput.value = '';
});
