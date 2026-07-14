let todos = [];

const addTodoBtn = document.querySelector(".add-todo-btn");
let todoName = document.querySelector(".todo-name");
let todoDesc = document.querySelector(".todo-desc");
const prioritySelector = document.querySelector(".priority-selector");
const priorities = document.querySelector(".priorities");
const cancel = document.querySelector(".cancel-add-todo");
const uncompleteTodos = document.querySelector(".uncomplete-todos");
const empty = document.querySelector(".empty-todos");
const complete = document.querySelector(".complete-todos");
const completeTasks = document.querySelector(".complete-tasks");
const uncompleteTasks = document.querySelector(".day-uncomplete-tasks");
const priorityTags = document.querySelector(".priority-tags");
const up = document.querySelector(".Up");
const down = document.querySelector(".Down");
const medium = document.querySelector(".Medium");
const cancelUpSvg = document.querySelector(".up-svg");
const cancelMediumSvg = document.querySelector(".medium-svg");
const cancelDownSvg = document.querySelector(".down-svg");
const cancelTodo = document.querySelector(".cancel-todo");
const submitTodo = document.querySelector(".submit-todo");

document.addEventListener("DOMContentLoaded", () => {
  todos = JSON.parse(localStorage.getItem("tasks")) || [];

  if (!todos.length) {
    uncompleteTodos.classList.add("hidden");
    uncompleteTodos.classList.remove("flex");
    empty.classList.add("flex");
    empty.classList.remove("hidden");
    uncompleteTasks.children[1].textContent = "تسکی برای امروز نداری!";
  } else {
    if (!uncompleteTodos.classList.contains("hidden")) return;
    else {
      uncompleteTodos.classList.add("flex");
      uncompleteTodos.classList.remove("hidden");
    }
    uncompleteTasks.children[1].textContent = `${todos.length} تسک را باید انجام دهید`;
    empty.classList.add("hidden");
    empty.classList.remove("flex");
  }

  renderTodos();
});

cancelUpSvg.addEventListener("click", () => {
  up.classList.add("hidden");
  up.classList.remove("flex");
  priorityTags.classList.add("flex");
  priorityTags.classList.remove("hidden");
  priorityTags.children[0].classList.remove("rotate-90");
});

cancelDownSvg.addEventListener("click", () => {
  down.classList.add("hidden");
  down.classList.remove("flex");
  priorityTags.classList.add("flex");
  priorityTags.classList.remove("hidden");
  priorityTags.children[0].classList.remove("rotate-90");
});

cancelMediumSvg.addEventListener("click", () => {
  medium.classList.add("hidden");
  medium.classList.remove("flex");
  priorityTags.classList.add("flex");
  priorityTags.classList.remove("hidden");
  priorityTags.children[0].classList.remove("rotate-90");
});

cancelTodo.addEventListener("click", () => {
  prioritySelector.classList.add("hidden");
  prioritySelector.classList.remove("flex");
  addTodoBtn.classList.add("flex");
  addTodoBtn.classList.remove("hidden");
  up.classList.add("hidden");
  up.classList.remove("flex");
  medium.classList.add("hidden");
  medium.classList.remove("flex");
  down.classList.add("hidden");
  down.classList.remove("flex");
  priorityTags.classList.add("flex");
  priorityTags.classList.remove("hidden");
  priorityTags.children[0].classList.remove("rotate-90");
  todoName.value = "";
  todoDesc.value = "";
});

priorityTags.addEventListener("click", () => {
  priorityTags.children[0].classList.toggle("rotate-90");
  if (priorities.classList.contains("flex")) {
    priorities.classList.add("hidden");
    priorities.classList.remove("flex");
  } else {
    priorities.classList.add("flex");
    priorities.classList.remove("hidden");
  }
});

priorities.addEventListener("click", (event) => {
  const priority = event.target.closest("span");
  if (!priority) return;

  const action = priority.dataset.action;

  priorities.classList.add("hidden");
  priorities.classList.remove("flex");
  priorityTags.classList.add("hidden");
  priorityTags.classList.remove("flex");

  switch (action) {
    case "up":
      up.classList.add("flex");
      up.classList.remove("hidden");
      break;
    case "down":
      down.classList.add("flex");
      down.classList.remove("hidden");
      break;
    case "medium":
      medium.classList.add("flex");
      medium.classList.remove("hidden");
      break;
  }
});

function saveTodos() {
  localStorage.setItem("tasks", JSON.stringify(todos));
}

addTodoBtn.addEventListener("click", (event) => {
  event.stopPropagation();

  addTodoBtn.classList.remove("flex");
  addTodoBtn.classList.add("hidden");
  prioritySelector.classList.remove("hidden");
  prioritySelector.classList.add("flex");
  prioritySelector.lastElementChild.children[1].value = "اضافه کردن تسک";
});

submitTodo.addEventListener("click", (event) => {
  event.stopPropagation();

  if (
    todoName.value === "" ||
    todoDesc.value === "" ||
    (up.classList.contains("hidden") &&
      down.classList.contains("hidden") &&
      medium.classList.contains("hidden"))
  ) {
    showToast("لطفا اطلاعات را کامل وارد کنید.");
    return;
  }

  let pr = "";

  if (up.classList.contains("flex")) pr = "بالا";
  else if (medium.classList.contains("flex")) pr = "متوسط";
  else pr = "پایین";

  let todo = {
    id: crypto.randomUUID(),
    title: todoName.value,
    description: todoDesc.value,
    isEditing: false,
    isCompleted: false,
    priority: pr,
  };

  todos.push(todo);
  saveTodos();
  todoName.value = "";
  todoDesc.value = "";

  if (up.classList.contains("flex")) {
    up.classList.remove("flex");
    up.classList.add("hidden");
  } else if (medium.classList.contains("flex")) {
    medium.classList.remove("flex");
    medium.classList.add("hidden");
  } else {
    down.classList.remove("flex");
    down.classList.add("hidden");
  }

  prioritySelector.classList.add("hidden");
  prioritySelector.classList.remove("flex");
  addTodoBtn.classList.add("flex");
  addTodoBtn.classList.remove("hidden");
  up.classList.add("hidden");
  up.classList.remove("flex");
  medium.classList.add("hidden");
  medium.classList.remove("flex");
  down.classList.add("hidden");
  down.classList.remove("flex");
  priorityTags.classList.add("flex");
  priorityTags.classList.remove("hidden");
  priorityTags.children[0].classList.remove("rotate-90");

  empty.classList.remove("flex");
  empty.classList.add("hidden");

  todos.forEach((todo) => {
    if (todo.isEditing) deleteTodo(todo.id);
  });

  renderTodos();
});

function countUncompletedTodos() {
  let count = 0;
  todos.forEach((todo) => {
    if (!todo.isCompleted) count++;
  });

  return count;
}

function countCompletedTodos() {
  let count = 0;
  todos.forEach((todo) => {
    if (todo.isCompleted) count++;
  });

  return count;
}

function showToast(message, type = "error") {
  const container = document.getElementById("toast-container");

  // تعیین رنگ بر اساس نوع پیام (success, error, info)
  const typeStyles = {
    error: "bg-red-600 text-black lg:text-[24px]",
  };

  // ایجاد عنصر جدید
  const toast = document.createElement("div");

  // اعمال کلاس‌های Tailwind برای ظاهر و انیمیشن ورود
  toast.className = `
    ${typeStyles[type]} 
    px-4 py-3 rounded-lg shadow-lg 
    font-medium text-center
    transform transition-all duration-300 ease-in-out
    opacity-0 translate-y-10
  `;

  toast.textContent = message;

  // اضافه کردن به کانتینر
  container.appendChild(toast);

  // شروع انیمیشن ورود (بعد از یک لحظه کوتاه)
  setTimeout(() => {
    toast.classList.remove("opacity-0", "translate-y-10");
    toast.classList.add("opacity-100", "translate-y-0");
  }, 10);

  // حذف خودکار بعد از ۳ ثانیه
  setTimeout(() => {
    // انیمیشن خروج
    toast.classList.add("opacity-0", "translate-y-10");
    toast.classList.remove("opacity-100", "translate-y-0");

    // حذف کامل از DOM بعد از اتمام انیمیشن
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

function renderTodos() {
  uncompleteTodos.innerHTML = "";
  complete.innerHTML = "";

  todos.forEach((todo) => {
    let bgColor = "";
    let color1 = "";
    let color2 = "";
    let width = "";
    let color3 = "";

    if (todo.priority === "بالا") {
      bgColor = "bg-[var(--color-primary-red)]";
      color1 = "bg-[var(--color-secondary-red)]";
      color2 = "text-[var(--color-primary-red)]";
      color3 = "dark:bg-[#3D2327]";
      width = "w-8";
    } else if (todo.priority === "متوسط") {
      bgColor = "bg-[var(--color-primary-yellow)]";
      color2 = "text-[var(--color-primary-yellow)]";
      color1 = "bg-[#FFEFD6]";
      color3 = "dark:bg-[#302F2D]";
      width = "w-16";
    } else {
      bgColor = "bg-[var(--color-primary-green)]";
      color1 = "bg-[#C3FFF1]";
      color2 = "text-[var(--color-primary-green)]";
      color3 = "dark:bg-[#233332]";
      width = "w-12";
    }

    if (!todo.isCompleted) {
      const todoHtml = `<div
                    class="relative after:content-[''] after:absolute flex after:right-0 after:top-3 after:bottom-3 after:w-1 after:${bgColor} bg-[var(--color-surface-light)] border-1 border-[#E9E9E9] dark:bg-[#091120] rounded-xl dark:border-none mb-5">
                    <div class="flex flex-col justify-start py-3 pr-4">
                        <input class="w-4 h-4 cursor-pointer" type="checkbox" onchange="todoCompleteHandler('${todo.id}')">
                    </div>
                    <div class="flex flex-1 flex-col justify-between py-3 px-4 gap-1 md:hidden">
                        <h2 class="font-semibold text-sm text-[#242424] dark:text-white">${todo.title}</h2>
                        <div
                            class="${color1} ${width} text-center rounded ${color2} ${color3}">
               ${todo.priority}</div>
                        <p class="font-normal text-xs text-[var(--color-indifferent-4)]">${todo.description}
                        </p>
                    </div>
                    <div class="hidden md:flex flex-1 flex-col gap-0">
                        <div class="flex py-3 px-4 pb-0 gap-4">
                            <h2
                                class="edit-title-${todo.id} font-semibold text-sm text-[#242424] dark:text-white md:font-bold md:text-[16px]">
                            ${todo.title}</h2>
                            <div
                                class="${color1} ${width} text-center rounded ${color2} ${color3} px-2 py-[2px]">
                              ${todo.priority}</div>
                        </div>
                        <p
                            class="edit-desc-${todo.id} font-normal text-xs text-[var(--color-indifferent-4)] py-3 px-4 md:regular md:text-[14px]">
                          ${todo.description}</p>
                    </div>
                    <div
                        class="flex flex-col justify-start items-end text-end py-3 px-4 dark:text-white cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor" class="size-6"
                            onclick="editOrDeleteTodo('${todo.id}')">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                        </svg>
                        <div
                            class="hidden edit-delete-${todo.id} bg-white border-1 border-[#EBEDEF] shadow-[0px_12px_24px_-6px_#1414190F] relative left-3 gap-[10px] p-[5px] rounded-lg dark:bg-[#0B192D] dark:border-[#293242] dark:shadow-[0px_12px_24px_-6px_#1414190F]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor" class="size-6 cursor-pointer hover:scale-110 transition-transform duration-300 hover:text-[var(--color-error)]"
                                onclick="deleteTodo('${todo.id}')">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                            <div class="w-px bg-[#EBEDEF] h-5 ml-[4px] dark:bg-[#293242]"></div>
                            <svg
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor" class="size-6 cursor-pointer hover:scale-110 transition-transform duration-300 hover:text-[var(--color-success)]"
                                onclick="editTodo('${todo.id}')">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>

                        </div>
                    </div>
                </div>
                <section
                class="${todo.isEditing ? "flex" : "hidden"} priority-selector-${todo.id} gap-4 w-full flex-col max-w-[944px] mt-1 mb-6 bg-[var(--color-on-primary-light)] border-1 border-[#E9E9E9] p-4 rounded-xl shadow-[0px_4px_58.5px_0px_#0000000F] dark:shadow-[0px_4px_58.5px_0px_rgba(0,0,0,0.06)] dark:border-[#3D3D3D] dark:bg-[#060C18]">
                <input
                    class="todo-name font-semibold text-sm text-[var(--color-indifferent-4)] focus:outline-none placeholder:text-gray-500 dark:placeholder:text-[var(--color-on-primary-dark)] md:font-bold md:text-[16px]"
                    type="text" placeholder="نام تسک" value="${todo.title}">
                <input
                    class="todo-desc font-normal text-xs text-[var(--color-indifferent-5)] focus:outline-none placeholder:text-gray-500 md:font-semibold md:text-[14px]"
                    type="text" placeholder="توضیحات" value="${todo.description}">
                <button
                    class="priority-tags-${todo.id} hidden w-20 gap-1 border-1 border-[#E9E9E9] text-[var(--color-indifferent-5)] cursor-pointer dark:border-[#83878F] dark:rounded" onclick="priority('${todo.id}')"><svg
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-6 ml-0 transition-transform duration-300">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5" />
                    </svg>
                    تگ ها
                </button>
                <div
                    class="priorities-${todo.id} hidden border-1 border-[#EBEDEF] bg-[#FFFFFF] p-[10px] w-44.5 rounded-lg dark:bg-[#0B192D] dark:border-[#293242]" onclick="eventPriority(event, '${todo.id}')">
                    <span
                        class="bg-[#C3FFF1] py-[2px] px-2 rounded text-[#11A483] font-bold text-[12px] ml-[8px] dark:bg-[#233332] cursor-pointer"
                        data-action="down">
                        پایین</span>
                    <div class="w-px bg-[#EBEDEF] h-5 ml-[4px] dark:bg-[#293242]"></div>
                    <span
                        class="bg-[#FFEFD6] py-[2px] px-2 rounded text-[#FFAF37] font-bold text-[12px] ml-[8px] dark:bg-[#302F2D] cursor-pointer"
                        data-action="medium">
                        متوسط</span>
                    <div class="w-px bg-[#EBEDEF] h-5 ml-[4px] dark:bg-[#293242]"></div>
                    <span
                        class="bg-[#FFE2DB] py-[2px] px-2 rounded text-[#FF5F37] font-bold text-[12px] ml-[8px] dark:bg-[#3D2327] cursor-pointer"
                        data-action="up">
                        بالا</span>
                </div>
                <div
                    class="bg-[#C3FFF1] Down-${todo.id} ${todo.priority === "پایین" ? "flex" : "hidden"} gap-2 justify-center items-center w-[88px] py-[2px] px-2 rounded text-[#11A483] font-bold text-[12px] dark:bg-[#233332] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-7 p-[6px] rounded-md dark:text-white down-svg"
                        onclick="cancelPriority('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    پایین
                </div>
                <div
                    class="bg-[#FFEFD6] Medium-${todo.id} ${todo.priority === "متوسط" ? "flex" : "hidden"} justify-center items-center w-[88px] py-[2px] px-2 rounded text-[#FFAF37] font-bold text-[12px] dark:bg-[#302F2D] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-7 p-[6px] rounded-md dark:text-white medium-svg"
                        onclick="cancelPriority('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    متوسط
                </div>
                <div
                    class="bg-[#FFE2DB] Up-${todo.id} ${todo.priority === "بالا" ? "flex" : "hidden"} gap-5 justify-center items-center py-[2px] w-[88px] px-2 rounded text-[#FF5F37] font-bold text-[12px] dark:bg-[#3D2327] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-7 p-[6px] rounded-md dark:text-white up-svg"
                        onclick="cancelPriority('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    بالا
                </div>
                <hr class="dark:text-[#3D3D3D] text-[#E9E9E9]">
                <button class="self-end flex gap-[6px] items-center cursor-pointer"><svg
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor"
                        class="size-8 bg-[#F5F5F5] p-[6px] cancel-todo rounded-md dark:bg-[#0C1B31] dark:text-white"
                        onclick="cancelEdit('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
                    </svg>
                    <input
                        class="bg-[var(--color-primary-blue)] submit-todo cursor-pointer text-[var(--color-on-primary-light)] rounded-md px-4 py-[6px] dark:bg-[#002247]"
                        type="button" value="ویرایش کردن تسک" onclick="updateTodo('${todo.id}')">
                </button>
            </section>`;

      uncompleteTodos.insertAdjacentHTML("beforeend", todoHtml);
      uncompleteTodos.classList.add("flex");
      uncompleteTodos.classList.remove("hidden");
    } else {
      const todoHtml = `<div
                    class="relative after:content-[''] after:absolute flex after:right-0 after:top-3 after:bottom-3 after:w-1 after:${bgColor} bg-[var(--color-surface-light)] border border-[#E9E9E9] dark:bg-[#091120] dark:border-none rounded-xl items-center justify-between p-4 shadow-[0px_4px_20px_rgba(0,0,0,0.02)]">
                    <div class="flex items-center gap-4">
                        <input class="w-4 h-4 cursor-pointer accent-[var(--color-primary-blue)]" onchange="todoCompleteHandler('${todo.id}')" type="checkbox" checked>
                        <h2
                            class="font-semibold text-sm text-[#242424] dark:text-gray-500 line-through md:font-bold md:text-[16px]">
                            ${todo.title}
                        </h2>
                    </div>
                    <div class="text-gray-400 dark:text-gray-500 cursor-pointer flex flex-col justify-start items-end text-end py-3 px-4">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor" class="size-6"
                            onclick="editOrDeleteTodo('${todo.id}')">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                        </svg>
                        <div
                            class="hidden edit-delete-${todo.id} bg-white border-1 border-[#EBEDEF] shadow-[0px_12px_24px_-6px_#1414190F] relative left-3 gap-[10px] p-[5px] rounded-lg dark:bg-[#0B192D] dark:border-[#293242] dark:shadow-[0px_12px_24px_-6px_#1414190F]">
                            <svg class="size-6 cursor-pointer hover:scale-110 transition-transform duration-300 hover:text-[var(--color-error)]"
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor"
                                onclick="deleteTodo('${todo.id}')">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                            <div class="w-px bg-[#EBEDEF] h-5 ml-[4px] dark:bg-[#293242]"></div>
                            <svg class="size-6 cursor-pointer hover:scale-110 transition-transform duration-300 hover:text-[var(--color-success)]"
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor"
                                onclick="editTodo('${todo.id}')">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>

                        </div>
                    </div>
                </div>
                <section
                class="${todo.isEditing ? "flex" : "hidden"} priority-selector-${todo.id} gap-4 w-full flex-col max-w-[944px] mt-1 mb-1 bg-[var(--color-on-primary-light)] border-1 border-[#E9E9E9] p-4 rounded-xl shadow-[0px_4px_58.5px_0px_#0000000F] dark:shadow-[0px_4px_58.5px_0px_rgba(0,0,0,0.06)] dark:border-[#3D3D3D] dark:bg-[#060C18]">
                <input
                    class="todo-name font-semibold text-sm text-[var(--color-indifferent-4)] focus:outline-none placeholder:text-gray-500 dark:placeholder:text-[var(--color-on-primary-dark)] md:font-bold md:text-[16px]"
                    type="text" placeholder="نام تسک" value="${todo.title}">
                <button
                    class="priority-tags-${todo.id} hidden w-20 gap-1 border-1 border-[#E9E9E9] text-[var(--color-indifferent-5)] cursor-pointer dark:border-[#83878F] dark:rounded" onclick="priority('${todo.id}')"><svg
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-6 ml-0 transition-transform duration-300">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5" />
                    </svg>
                    تگ ها
                </button>
                <div
                    class="priorities-${todo.id} hidden border-1 border-[#EBEDEF] bg-[#FFFFFF] p-[10px] w-44.5 rounded-lg dark:bg-[#0B192D] dark:border-[#293242]" onclick="eventPriority(event, '${todo.id}')">
                    <span
                        class="bg-[#C3FFF1] py-[2px] px-2 rounded text-[#11A483] font-bold text-[12px] ml-[8px] dark:bg-[#233332] cursor-pointer"
                        data-action="down">
                        پایین</span>
                    <div class="w-px bg-[#EBEDEF] h-5 ml-[4px] dark:bg-[#293242]"></div>
                    <span
                        class="bg-[#FFEFD6] py-[2px] px-2 rounded text-[#FFAF37] font-bold text-[12px] ml-[8px] dark:bg-[#302F2D] cursor-pointer"
                        data-action="medium">
                        متوسط</span>
                    <div class="w-px bg-[#EBEDEF] h-5 ml-[4px] dark:bg-[#293242]"></div>
                    <span
                        class="bg-[#FFE2DB] py-[2px] px-2 rounded text-[#FF5F37] font-bold text-[12px] ml-[8px] dark:bg-[#3D2327] cursor-pointer"
                        data-action="up">
                        بالا</span>
                </div>
                <div
                    class="bg-[#C3FFF1] Down-${todo.id} ${todo.priority === "پایین" ? "flex" : "hidden"} gap-2 justify-center items-center w-[88px] py-[2px] px-2 rounded text-[#11A483] font-bold text-[12px] dark:bg-[#233332] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-7 p-[6px] rounded-md dark:text-white down-svg"
                        onclick="cancelPriority('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    پایین
                </div>
                <div
                    class="bg-[#FFEFD6] Medium-${todo.id} ${todo.priority === "متوسط" ? "flex" : "hidden"} justify-center items-center w-[88px] py-[2px] px-2 rounded text-[#FFAF37] font-bold text-[12px] dark:bg-[#302F2D] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-7 p-[6px] rounded-md dark:text-white medium-svg"
                        onclick="cancelPriority('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    متوسط
                </div>
                <div
                    class="bg-[#FFE2DB] Up-${todo.id} ${todo.priority === "بالا" ? "flex" : "hidden"} gap-5 justify-center items-center py-[2px] w-[88px] px-2 rounded text-[#FF5F37] font-bold text-[12px] dark:bg-[#3D2327] cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="size-7 p-[6px] rounded-md dark:text-white up-svg"
                        onclick="cancelPriority('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    بالا
                </div>
                <hr class="dark:text-[#3D3D3D] text-[#E9E9E9]">
                <button class="self-end flex gap-[6px] items-center cursor-pointer"><svg
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor"
                        class="size-8 bg-[#F5F5F5] p-[6px] cancel-todo rounded-md dark:bg-[#0C1B31] dark:text-white"
                        onclick="cancelEdit('${todo.id}')">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
                    </svg>
                    <input
                        class="bg-[var(--color-primary-blue)] submit-todo cursor-pointer text-[var(--color-on-primary-light)] rounded-md px-4 py-[6px] dark:bg-[#002247]"
                        type="button" value="ویرایش کردن تسک" onclick="updateTodo('${todo.id}')">
                </button>
            </section>`;

      complete.insertAdjacentHTML("beforeend", todoHtml);
      complete.classList.add("flex");
      complete.classList.remove("hidden");
    }
  });

  saveTodos();

  if (!countUncompletedTodos()) {
    uncompleteTasks.children[1].textContent = "تسکی برای امروز نداری!";
    empty.classList.add("flex");
    empty.classList.remove("hidden");
  } else {
    uncompleteTasks.children[1].textContent = `${countUncompletedTodos()} تسک را باید انجام دهید.`;
    empty.classList.add("hidden");
    empty.classList.remove("flex");
  }

  if (!countCompletedTodos()) {
    completeTasks.children[1].textContent = "هیچ تسکی رو انجام ندادی!";
  } else {
    completeTasks.children[1].textContent = `${countCompletedTodos()} تسک را انجام دادی.`;
  }
}

function editOrDeleteTodo(id) {
  const div = document.querySelector(`.edit-delete-${id}`);
  div.classList.toggle("flex");
  div.classList.toggle("hidden");
}

function editTodo(id) {
  todos = todos.map((todo) => ({
    ...todo,
    isEditing: todo.id === id,
  }));

  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}

function updateTodo(id) {
  const todo = todos.find((todo) => todo.id === id);

  if (todo.isCompleted) {
    const titleInput = document.querySelector(
      `.priority-selector-${id} .todo-name`,
    );

    const title = titleInput.value.trim();
    const u = document.querySelector(`.Up-${id}`);
    const d = document.querySelector(`.Down-${id}`);
    const m = document.querySelector(`.Medium-${id}`);

    if (
      title === "" ||
      (u.classList.contains("hidden") &&
        d.classList.contains("hidden") &&
        m.classList.contains("hidden"))
    ) {
      showToast("لطفا اطلاعات را کامل وارد کنید.");
      return;
    }

    let priority = "";

    if (u.classList.contains("flex")) priority = "بالا";
    else if (m.classList.contains("flex")) priority = "متوسط";
    else priority = "پایین";

    todos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          title,
          isEditing: false,
          priority,
        };
      }

      return {
        ...todo,
        isEditing: false,
      };
    });
  } else {
    const titleInput = document.querySelector(
      `.priority-selector-${id} .todo-name`,
    );
    const descInput = document.querySelector(
      `.priority-selector-${id} .todo-desc`,
    );

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();
    const u = document.querySelector(`.Up-${id}`);
    const d = document.querySelector(`.Down-${id}`);
    const m = document.querySelector(`.Medium-${id}`);

    if (
      title === "" ||
      desc === "" ||
      (u.classList.contains("hidden") &&
        d.classList.contains("hidden") &&
        m.classList.contains("hidden"))
    ) {
      showToast("لطفا اطلاعات را کامل وارد کنید.");
      return;
    }

    let priority = "";

    if (u.classList.contains("flex")) priority = "بالا";
    else if (m.classList.contains("flex")) priority = "متوسط";
    else priority = "پایین";

    todos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          title,
          description: desc,
          isEditing: false,
          priority,
        };
      }

      return {
        ...todo,
        isEditing: false,
      };
    });
  }

  saveTodos();
  renderTodos();
}

function todoCompleteHandler(id) {
  const todo = todos.find((todo) => {
    if (todo.id === id) {
      return todo;
    }
  });

  if (todo.isCompleted) {
    todo.isCompleted = false;
  } else {
    todo.isCompleted = true;
  }

  saveTodos();
  renderTodos();
}

function cancelEdit(id) {
  const todo = todos.find((todo) => todo.id === id);

  if (!todo) return;

  todo.isEditing = false;

  saveTodos();
  renderTodos();
}

function cancelPriority(id) {
  const element = document.querySelector(`.Down-${id}`);
  element.classList.add("hidden");
  element.classList.remove("flex");

  const e = document.querySelector(`.Up-${id}`);
  e.classList.add("hidden");
  e.classList.remove("flex");

  const el = document.querySelector(`.Medium-${id}`);
  el.classList.add("hidden");
  el.classList.remove("flex");

  const p = document.querySelector(`.priority-tags-${id}`);
  p.classList.add("flex");
  p.classList.remove("hidden");
}

function priority(id) {
  const pr = document.querySelector(`.priority-tags-${id}`);
  const prTodo = document.querySelector(`.priorities-${id}`);
  pr.children[0].classList.toggle("rotate-90");
  if (prTodo.classList.contains("flex")) {
    prTodo.classList.add("hidden");
    prTodo.classList.remove("flex");
  } else {
    prTodo.classList.add("flex");
    prTodo.classList.remove("hidden");
  }
}

function eventPriority(event, id) {
  const priority = event.target.closest("span");
  if (!priority) return;

  const action = priority.dataset.action;
  const priorities = document.querySelector(`.priorities-${id}`);
  const u = document.querySelector(`.Up-${id}`);
  const m = document.querySelector(`.Medium-${id}`);
  const d = document.querySelector(`.Down-${id}`);
  const tag = document.querySelector(`.priority-tags-${id}`);

  priorities.classList.add("hidden");
  priorities.classList.remove("flex");
  tag.classList.add("hidden");
  tag.classList.remove("flex");

  switch (action) {
    case "up":
      u.classList.add("flex");
      u.classList.remove("hidden");
      break;
    case "down":
      d.classList.add("flex");
      d.classList.remove("hidden");
      break;
    case "medium":
      m.classList.add("flex");
      m.classList.remove("hidden");
      break;
  }
}
