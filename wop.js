const workoutForm = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");
const totalWorkouts = document.getElementById("totalWorkouts");
const themeToggle = document.getElementById("themeToggle");

let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

function renderWorkouts() {
  workoutList.innerHTML = "";

  workouts.forEach((workout, index) => {

    const card = document.createElement("div");
    card.classList.add("workout-card");

    card.innerHTML = `
      <h3>${workout.workoutName}</h3>
      <p><strong>Exercise:</strong> ${workout.exerciseName}</p>
      <p><strong>Sets:</strong> ${workout.sets}</p>
      <p><strong>Reps:</strong> ${workout.reps}</p>
      <p><strong>Day:</strong> ${workout.day}</p>

      <button class="delete-btn" onclick="deleteWorkout(${index})">
        Delete
      </button>
    `;

    workoutList.appendChild(card);
  });

  totalWorkouts.textContent = workouts.length;

  localStorage.setItem("workouts", JSON.stringify(workouts));
}

workoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const workout = {
    workoutName: document.getElementById("workoutName").value,
    exerciseName: document.getElementById("exerciseName").value,
    sets: document.getElementById("sets").value,
    reps: document.getElementById("reps").value,
    day: document.getElementById("day").value
  };

  workouts.push(workout);

  renderWorkouts();

  workoutForm.reset();
});

function deleteWorkout(index) {
  workouts.splice(index, 1);
  renderWorkouts();
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

renderWorkouts();