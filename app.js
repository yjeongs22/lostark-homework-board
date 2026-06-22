const STORAGE_KEY = "loa-homework-board-v1";
const dayLabels = ["수", "목", "금", "토", "일", "월", "화"];
const defaultRotationTasks = ["카던", "가토", "낙원", "스토리", "레이드"];

const referenceRaidCatalog = [
  { name: "지평의 성당 1단계 (1700)", gold: 30000 },
  { name: "지평의 성당 2단계 (1720)", gold: 40000 },
  { name: "지평의 성당 3단계 (1750)", gold: 50000 },
  { name: "세르카 노말 (1710)", gold: 35000 },
  { name: "세르카 하드 (1730)", gold: 44000 },
  { name: "세르카 나이트메어 (1740)", gold: 54000 },
  { name: "종막 노말 (1710)", gold: 40000 },
  { name: "종막 하드 (1730)", gold: 52000 },
  { name: "4막 노말 (1700)", gold: 33000 },
  { name: "4막 하드 (1720)", gold: 42000 },
  { name: "3막 노말 (1680)", gold: 21000 },
  { name: "3막 하드 (1700)", gold: 27000 },
  { name: "2막 노말 (1670)", gold: 16500 },
  { name: "2막 하드 (1690)", gold: 23000 },
  { name: "1막 노말 (1660)", gold: 11500 },
  { name: "1막 하드 (1680)", gold: 18000 },
  { name: "서막 노말 or 싱글 (1620)", gold: 6100 },
  { name: "서막 하드 (1640)", gold: 7200 },
  { name: "베히모스", gold: 7200 },
  { name: "카멘 싱글 (1610)", gold: 6400 },
  { name: "상아탑 싱글 (1600)", gold: 5200 },
  { name: "일리아칸 싱글 (1580)", gold: 4700 },
];

const referenceCharacters = [
  ["닳른 (1730)", ["종막 하드 (1730)", "세르카 하드 (1730)", "4막 하드 (1720)"], [true, false, true]],
  ["1 :: 갏른", ["1막 노말 (1660)", "서막 노말 or 싱글 (1620)", "카멘 싱글 (1610)"], [false, false, false]],
  ["1 :: 낧른", ["1막 노말 (1660)", "서막 노말 or 싱글 (1620)", "카멘 싱글 (1610)"], [false, false, false]],
  ["1 :: 앓른", ["1막 노말 (1660)", "서막 노말 or 싱글 (1620)", "베히모스"], [false, false, false]],
  ["1 :: 호왕", ["3막 노말 (1680)", "2막 노말 (1670)", "1막 노말 (1660)"], [false, false, false]],
  ["1 :: 서명지", ["4막 노말 (1700)", "3막 노말 (1680)", "2막 노말 (1670)"], [false, false, false]],
  ["2 :: 싹뚝삭뚝", ["4막 노말 (1700)", "3막 노말 (1680)", "2막 노말 (1670)"], [false, false, false]],
  ["2 :: 최아공", ["1막 노말 (1660)", "서막 노말 or 싱글 (1620)", "카멘 싱글 (1610)"], [false, false, false]],
  ["2 :: 에고에공", ["서막 노말 or 싱글 (1620)", "카멘 싱글 (1610)", "상아탑 싱글 (1600)"], [false, false, false]],
  ["2 :: 쓰카스카", ["카멘 싱글 (1610)", "일리아칸 싱글 (1580)", ""], [false, false, false]],
  ["2 :: 삐끼비기", ["일리아칸 싱글 (1580)", "", ""], [false, false, false]],
  ["2 :: 알카랄카", ["일리아칸 싱글 (1580)", "", ""], [false, false, false]],
  ["4 :: 붕붕디붕띠", ["일리아칸 싱글 (1580)", "상아탑 싱글 (1600)", ""], [false, false, false]],
  ["4 :: 붕붕브붕띠", ["일리아칸 싱글 (1580)", "", ""], [false, false, false]],
  ["4 :: 붕붕워붕띠", ["일리아칸 싱글 (1580)", "", ""], [false, false, false]],
  ["4 :: 붕붕창붕띠", ["", "", ""], [false, false, false]],
  ["4 :: 창고캐캐캐캨", ["일리아칸 싱글 (1580)", "", ""], [false, false, false]],
];

const referenceCharacterDetails = [
  ["1. 갏른 (1661)", "1670 (아브렐슈드 솔로잉)"],
  ["2. 낧른 (1660)", "1670 (아브렐슈드 솔로잉)"],
  ["닳른 (1730)", "장비 계승하기, 1740"],
  ["3. 랋른 (1606)", "1640 (림레이크)"],
  ["4. 맗른 (1590)", "플레체 밀기"],
  ["5. 밣른 (1490)", "엘가시아 밀기"],
  ["6. 삻른 (1603)", "1640 (림레이크)"],
  ["7. 앓른 (1660)", "1670 (아브렐슈드 솔로잉)"],
  ["8. 잟른 (1592)", "1600 (쿠르잔 북부)"],
  ["9. 찷른 (635)", "욘 밀기"],
  ["10. 캃른 (1600)", "쿠르잔 북부 밀기"],
  ["11. 탏른 (1475)", "엘가시아 밀기"],
  ["12. 팛른 (805)", "욘 밀기"],
  ["13. 핧른 (1598)", "1600 (쿠르잔 북부)"],
  ["14. 궁수NPC1 (1609)", "1640 (림레이크)"],
  ["15. 소원킬러 (1573)", "볼다이크 밀기"],
  ["16. 서명지 (1708)", "오쉬의 지원 코어 10P 만들기 (대략 15만골)"],
  ["17. 최연정 (1100)", "파푸니카 밀기"],
  ["18. 21세최연정의마지막호왕 (1684)", "무기 상재 20 (대략 8.5만골)"],
  ["19. 22세최연정의마지막만월 (1606)", "1640 (림레이크)"],
  ["20. 23세최연정의막타브레스 (1591)", "1600 (쿠르잔 북부)"],
  ["21. 23세최연정의마지막사냥 (1585)", "1600 (쿠르잔 북부)"],
  ["22. 23세최연정의마지막시간", "생성 예정"],
  ["22. 싹뚝삭뚝 (1702)", "목걸이 (추피 상 / 깡공 하 -> 적추피 중, 추피 중 - 대략 8.5만골)"],
  ["23. 최아공 (1663)", "1670 (아브렐슈드 솔로잉)"],
  ["24. 에고에공 (1647)", "림레이크 밀기"],
  ["25. 심판심빤 (1580)", "쿠르잔 남부 밀기"],
  ["26. 쓰카스카 (1610)", "1640 (림레이크)"],
  ["27. 데앙마 (1585)", "1600 (쿠르잔 북부)"],
  ["28. 야마자키권왕 (1594)", "1600 (쿠르잔 북부)"],
  ["29. 알카랄카 (1590)", "1600 (쿠르잔 북부)"],
  ["30. 따당땨당 (1582)", "쿠르잔 남부 밀기"],
  ["31. 쁘커브커 (-)", "지식전수 (베른까지)"],
  ["32. 삐끼비기 (1590)", "1600 (쿠르잔 북부)"],
  ["33. 붕붕디붕띠 (1610)", "1600 (쿠르잔 북부) / 플레체"],
  ["34. 붕붕브붕띠 (1594)", "1600 (쿠르잔 북부)"],
  ["35. 붕붕창붕띠 (1561)", "플레체 밀기"],
  ["36. 붕붕워붕띠 (1585)", "쿠르잔 남부 밀기"],
  ["38. 창고캐캐캐캨 (1593)", "1600 (쿠르잔 북부)"],
  ["39. 붕붕차붕띠", "생성 예정"],
];

const defaultState = {
  filter: "all",
  apiKey: "",
  raidCatalog: referenceRaidCatalog,
  rotationTasks: defaultRotationTasks,
  rotationPlan: null,
  dailyTasks: ["카오스 던전", "가디언 토벌", "에포나 의뢰"],
  weeklyTasks: ["어비스 던전", "군단장 레이드", "카양겔/상아탑", "주간 에포나"],
  characters: [
    {
      id: crypto.randomUUID(),
      name: "본캐",
      level: "1640",
      server: "",
      className: "",
      goal: "",
      raids: createEmptyRaids(),
      taskConfig: {},
      checks: {},
    },
  ],
};

let state = loadState();

const els = {
  characterForm: document.querySelector("#characterForm"),
  characterName: document.querySelector("#characterName"),
  characterLevel: document.querySelector("#characterLevel"),
  dailyPercent: document.querySelector("#dailyPercent"),
  weeklyPercent: document.querySelector("#weeklyPercent"),
  characterCount: document.querySelector("#characterCount"),
  weeklyGold: document.querySelector("#weeklyGold"),
  characterGrid: document.querySelector("#characterGrid"),
  characterTemplate: document.querySelector("#characterTemplate"),
  dailyTaskList: document.querySelector("#dailyTaskList"),
  weeklyTaskList: document.querySelector("#weeklyTaskList"),
  resetDaily: document.querySelector("#resetDaily"),
  resetWeekly: document.querySelector("#resetWeekly"),
  restoreDefaults: document.querySelector("#restoreDefaults"),
  statusLine: document.querySelector("#statusLine"),
  apiKeyForm: document.querySelector("#apiKeyForm"),
  apiKey: document.querySelector("#apiKey"),
  clearApiKey: document.querySelector("#clearApiKey"),
  apiSearchForm: document.querySelector("#apiSearchForm"),
  apiCharacterName: document.querySelector("#apiCharacterName"),
  apiStatus: document.querySelector("#apiStatus"),
  importSheetPreset: document.querySelector("#importSheetPreset"),
  rotationForm: document.querySelector("#rotationForm"),
  rotationSlots: document.querySelector("#rotationSlots"),
  clearRotation: document.querySelector("#clearRotation"),
  rotationSummary: document.querySelector("#rotationSummary"),
  rotationBoard: document.querySelector("#rotationBoard"),
  filterTabs: document.querySelectorAll(".filter-tabs button"),
  taskForms: document.querySelectorAll(".mini-form"),
};

function createEmptyRaids() {
  return Array.from({ length: 3 }, () => ({ name: "", done: false }));
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(defaultState);

  try {
    const parsed = JSON.parse(saved);
    const dailyTasks = parsed.dailyTasks?.length ? parsed.dailyTasks : defaultState.dailyTasks;
    const weeklyTasks = parsed.weeklyTasks?.length ? parsed.weeklyTasks : defaultState.weeklyTasks;
    return {
      ...structuredClone(defaultState),
      ...parsed,
      dailyTasks,
      weeklyTasks,
      raidCatalog: parsed.raidCatalog?.length ? parsed.raidCatalog : defaultState.raidCatalog,
      rotationTasks: parsed.rotationTasks?.length ? parsed.rotationTasks : defaultState.rotationTasks,
      rotationPlan: normalizeRotationPlan(parsed.rotationPlan),
      characters: normalizeCharacters(parsed.characters?.length ? parsed.characters : defaultState.characters, dailyTasks, weeklyTasks),
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function normalizeRotationPlan(plan) {
  if (!plan?.days?.length) return null;
  return {
    weekStart: plan.weekStart || getWednesdayStart(new Date()).iso,
    slotsPerDay: Number(plan.slotsPerDay || 5),
    createdAt: plan.createdAt || new Date().toISOString(),
    days: plan.days.slice(0, 7).map((day) => ({
      date: day.date,
      assignments: Array.isArray(day.assignments)
        ? day.assignments.map((assignment) => ({
            characterId: assignment.characterId || "",
            characterName: cleanCharacterName(assignment.characterName || "이름 없음"),
            level: assignment.level || "",
            goal: assignment.goal || "",
            tasks: normalizeRotationChecks(assignment.tasks, defaultRotationTasks),
          }))
        : [],
    })),
  };
}

function normalizeRotationChecks(tasks = {}, taskList = defaultRotationTasks) {
  return Object.fromEntries(taskList.map((task) => [task, Boolean(tasks[task])]));
}

function normalizeCharacters(characters, dailyTasks = defaultState.dailyTasks, weeklyTasks = defaultState.weeklyTasks) {
  return characters.map((character) => ({
    ...character,
    name: cleanCharacterName(character.name || ""),
    level: character.level || extractLevel(character.name || ""),
    server: character.server || "",
    className: character.className || "",
    goal: character.goal || "",
    raids: normalizeRaids(character.raids),
    taskConfig: normalizeTaskConfig(character.taskConfig, dailyTasks, weeklyTasks),
    checks: character.checks || {},
  }));
}

function normalizeTaskConfig(taskConfig = {}, dailyTasks = defaultState.dailyTasks, weeklyTasks = defaultState.weeklyTasks) {
  return {
    daily: Object.fromEntries(dailyTasks.map((task) => [task, taskConfig.daily?.[task] !== false])),
    weekly: Object.fromEntries(weeklyTasks.map((task) => [task, taskConfig.weekly?.[task] !== false])),
  };
}

function normalizeRaids(raids) {
  const normalized = Array.isArray(raids) ? raids.slice(0, 3) : [];
  while (normalized.length < 3) normalized.push({ name: "", done: false });
  return normalized.map((raid) => ({ name: raid?.name || "", done: Boolean(raid?.done) }));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function taskKey(kind, task) {
  return `${kind}:${task}`;
}

function allVisibleTasks() {
  if (state.filter === "daily") return { daily: state.dailyTasks, weekly: [] };
  if (state.filter === "weekly") return { daily: [], weekly: state.weeklyTasks };
  return { daily: state.dailyTasks, weekly: state.weeklyTasks };
}

function getEnabledTasks(character, kind) {
  const tasks = kind === "daily" ? state.dailyTasks : state.weeklyTasks;
  character.taskConfig = normalizeTaskConfig(character.taskConfig, state.dailyTasks, state.weeklyTasks);
  return tasks.filter((task) => character.taskConfig[kind]?.[task] !== false);
}

function getStats(kind) {
  const total = state.characters.reduce((sum, character) => sum + getEnabledTasks(character, kind).length, 0);
  if (!total) return { done: 0, total: 0, percent: 0 };

  const done = state.characters.reduce((sum, character) => {
    return sum + getEnabledTasks(character, kind).filter((task) => character.checks[taskKey(kind, task)]).length;
  }, 0);

  return { done, total, percent: Math.round((done / total) * 100) };
}

function getCharacterPercent(character) {
  const tasks = [
    ...getEnabledTasks(character, "daily").map((task) => taskKey("daily", task)),
    ...getEnabledTasks(character, "weekly").map((task) => taskKey("weekly", task)),
  ];
  if (!tasks.length) return 0;
  const done = tasks.filter((key) => character.checks[key]).length;
  return Math.round((done / tasks.length) * 100);
}

function getRaidGold(raidName) {
  return state.raidCatalog.find((raid) => raid.name === raidName)?.gold || 0;
}

function getCharacterGold(character) {
  return normalizeRaids(character.raids).reduce((sum, raid) => {
    return sum + (raid.done ? getRaidGold(raid.name) : 0);
  }, 0);
}

function getGoldStats() {
  return state.characters.reduce(
    (stats, character) => {
      normalizeRaids(character.raids).forEach((raid) => {
        const gold = getRaidGold(raid.name);
        stats.max += gold;
        if (raid.done) stats.earned += gold;
      });
      return stats;
    },
    { earned: 0, max: 0 },
  );
}

function renderSummary() {
  const daily = getStats("daily");
  const weekly = getStats("weekly");
  const openDaily = daily.total - daily.done;
  const openWeekly = weekly.total - weekly.done;

  els.dailyPercent.textContent = `${daily.percent}%`;
  els.weeklyPercent.textContent = `${weekly.percent}%`;
  els.characterCount.textContent = state.characters.length;
  els.weeklyGold.textContent = formatGold(getGoldStats().earned);
  els.statusLine.textContent =
    openDaily + openWeekly === 0
      ? "모든 숙제가 완료됐습니다. 오늘은 편하게 쉬어도 좋아요."
      : `남은 일일 ${openDaily}개 · 남은 주간 ${openWeekly}개`;
}

function renderTaskLists() {
  renderTaskList(els.dailyTaskList, "daily", state.dailyTasks);
  renderTaskList(els.weeklyTaskList, "weekly", state.weeklyTasks);
}

function renderTaskList(container, kind, tasks) {
  container.replaceChildren(
    ...tasks.map((task) => {
      const item = document.createElement("li");
      const label = document.createElement("span");
      const button = document.createElement("button");

      label.textContent = task;
      button.type = "button";
      button.textContent = "×";
      button.title = `${task} 삭제`;
      button.addEventListener("click", () => removeTask(kind, task));

      item.append(label, button);
      return item;
    }),
  );
}

function renderCharacters() {
  const { daily, weekly } = allVisibleTasks();

  if (!state.characters.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = "캐릭터를 추가하면 숙제 보드가 열립니다.<br />이름과 아이템 레벨만 넣고 시작하세요.";
    els.characterGrid.replaceChildren(empty);
    return;
  }

  const cards = state.characters.map((character) => {
    const card = els.characterTemplate.content.firstElementChild.cloneNode(true);
    const title = card.querySelector("h3");
    const subtitle = card.querySelector("p");
    const deleteButton = card.querySelector(".delete-character");
    const progress = card.querySelector(".progress-bar span");
    const percentText = card.querySelector(".progress-wrap strong");
    const groups = card.querySelector(".task-groups");
    const percent = getCharacterPercent(character);

    title.textContent = character.name;
    subtitle.textContent = getCharacterSubtitle(character);
    progress.style.width = `${percent}%`;
    percentText.textContent = `${percent}%`;
    deleteButton.addEventListener("click", () => removeCharacter(character.id));

    const dailyTasks = daily.length ? getEnabledTasks(character, "daily") : [];
    const weeklyTasks = weekly.length ? getEnabledTasks(character, "weekly") : [];

    if (dailyTasks.length) groups.append(createTaskGroup("일일 숙제", "daily", dailyTasks, character, card));
    if (weeklyTasks.length) groups.append(createTaskGroup("주간 숙제", "weekly", weeklyTasks, character, card));
    groups.append(createGoalEditor(character, subtitle));
    groups.append(createCharacterSettings(character));
    groups.append(createRaidGroup(character));

    return card;
  });

  els.characterGrid.replaceChildren(...cards);
}

function renderRotation() {
  if (!state.rotationPlan) {
    const start = getWednesdayStart(new Date());
    els.rotationSummary.textContent = `${formatDateLabel(start.date)} 시작 주간을 아직 뽑지 않았습니다. 수요일에 이번 주 순서를 만들어두세요.`;
    els.rotationBoard.replaceChildren(createRotationEmptyState());
    return;
  }

  const weekStart = parseLocalDate(state.rotationPlan.weekStart);
  const todayIso = toLocalIsoDate(new Date());
  const totalAssignments = state.rotationPlan.days.reduce((sum, day) => sum + day.assignments.length, 0);
  const doneCount = getRotationDoneCount();
  const totalChecks = totalAssignments * state.rotationTasks.length;

  els.rotationSlots.value = state.rotationPlan.slotsPerDay || 5;
  els.rotationSummary.textContent = `${formatDateLabel(weekStart)} 시작 · ${totalAssignments}명 배정 · ${doneCount}/${totalChecks} 완료`;

  els.rotationBoard.replaceChildren(
    ...state.rotationPlan.days.map((day, index) => createRotationDay(day, index, todayIso)),
  );
}

function createRotationEmptyState() {
  const empty = document.createElement("div");
  empty.className = "rotation-empty";
  empty.textContent = "캐릭터를 등록한 뒤 이번 주 랜덤 뽑기를 누르면 날짜별 숙제가 생깁니다.";
  return empty;
}

function createRotationDay(day, dayIndex, todayIso) {
  const article = document.createElement("article");
  const title = document.createElement("h3");
  const subtitle = document.createElement("p");
  const list = document.createElement("div");
  const isToday = day.date === todayIso;

  article.className = `rotation-day${isToday ? " is-today" : ""}`;
  title.textContent = `${dayLabels[dayIndex]}요일`;
  subtitle.textContent = `${formatDateLabel(parseLocalDate(day.date))}${isToday ? " · 오늘" : ""}`;
  list.className = "rotation-list";

  if (!day.assignments.length) {
    const empty = document.createElement("span");
    empty.className = "rotation-day__empty";
    empty.textContent = "배정 없음";
    list.append(empty);
  } else {
    day.assignments.forEach((assignment) => {
      list.append(createRotationAssignment(day.date, assignment));
    });
  }

  article.append(title, subtitle, list);
  return article;
}

function createRotationAssignment(date, assignment) {
  const row = document.createElement("section");
  const name = document.createElement("strong");
  const meta = document.createElement("p");
  const checks = document.createElement("div");

  row.className = "rotation-assignment";
  name.textContent = assignment.characterName;
  meta.textContent = getRotationAssignmentMeta(assignment);
  meta.hidden = !meta.textContent;
  checks.className = "rotation-checks";

  state.rotationTasks.forEach((task) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");

    label.className = `rotation-check${assignment.tasks?.[task] ? " done" : ""}`;
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(assignment.tasks?.[task]);
    checkbox.addEventListener("change", () => toggleRotationTask(date, assignment.characterId, assignment.characterName, task, label));
    text.textContent = task;

    label.append(checkbox, text);
    checks.append(label);
  });

  row.append(name, meta, checks);
  return row;
}

function getRotationAssignmentMeta(assignment) {
  const details = [];
  if (assignment.level) details.push(`Lv. ${assignment.level}`);
  if (assignment.goal) details.push(assignment.goal);
  return details.join(" · ");
}

function createGoalEditor(character, subtitleElement) {
  const form = document.createElement("form");
  const levelLabel = document.createElement("label");
  const levelInput = document.createElement("input");
  const goalLabel = document.createElement("label");
  const goalInput = document.createElement("input");
  const button = document.createElement("button");

  form.className = "goal-editor";
  levelLabel.textContent = "레벨";
  levelLabel.htmlFor = `level-${character.id}`;
  levelInput.id = `level-${character.id}`;
  levelInput.type = "text";
  levelInput.inputMode = "decimal";
  levelInput.maxLength = 12;
  levelInput.value = character.level || "";
  levelInput.placeholder = "예: 1640";

  goalLabel.textContent = "목표";
  goalLabel.htmlFor = `goal-${character.id}`;
  goalInput.id = `goal-${character.id}`;
  goalInput.type = "text";
  goalInput.maxLength = 80;
  goalInput.value = character.goal || "";
  goalInput.placeholder = "목표 메모";
  button.type = "submit";
  button.textContent = "저장";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateCharacterMeta(character.id, levelInput.value, goalInput.value, subtitleElement);
    button.textContent = "저장됨";
    window.setTimeout(() => {
      button.textContent = "저장";
    }, 900);
  });

  levelInput.addEventListener("change", () => {
    updateCharacterMeta(character.id, levelInput.value, goalInput.value, subtitleElement);
  });

  goalInput.addEventListener("change", () => {
    updateCharacterMeta(character.id, levelInput.value, goalInput.value, subtitleElement);
  });

  form.append(levelLabel, levelInput, goalLabel, goalInput, button);
  return form;
}

function createRaidGroup(character) {
  const group = document.createElement("section");
  const heading = document.createElement("h4");
  const rows = document.createElement("div");
  const total = document.createElement("p");

  group.className = "task-group raid-group";
  rows.className = "raid-rows";
  heading.textContent = "레이드 수입";

  normalizeRaids(character.raids).forEach((raid, index) => {
    const row = document.createElement("div");
    const checkbox = document.createElement("input");
    const select = document.createElement("select");
    const gold = document.createElement("span");

    row.className = "raid-row";
    checkbox.type = "checkbox";
    checkbox.checked = raid.done;
    checkbox.disabled = !raid.name;
    checkbox.addEventListener("change", () => toggleRaid(character.id, index, total));

    select.append(createRaidOption("", `레이드 ${index + 1}`));
    state.raidCatalog.forEach((item) => {
      select.append(createRaidOption(item.name, item.name));
    });
    select.value = raid.name;
    select.addEventListener("change", () => updateRaidSelection(character.id, index, select.value, checkbox, gold, total));

    gold.textContent = raid.name ? formatGold(getRaidGold(raid.name)) : "-";
    row.append(checkbox, select, gold);
    rows.append(row);
  });

  total.className = "raid-total";
  total.textContent = `완료 수입 ${formatGold(getCharacterGold(character))} 골드`;

  group.append(heading, rows, total);
  return group;
}

function createRaidOption(value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  return option;
}

function createCharacterSettings(character) {
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  const body = document.createElement("div");

  details.className = "character-settings";
  summary.textContent = "숙제 설정";
  body.className = "character-settings__body";

  body.append(createTaskConfigGroup("일일", "daily", state.dailyTasks, character));
  body.append(createTaskConfigGroup("주간", "weekly", state.weeklyTasks, character));
  details.append(summary, body);
  return details;
}

function createTaskConfigGroup(title, kind, tasks, character) {
  const group = document.createElement("section");
  const heading = document.createElement("h4");
  const list = document.createElement("div");

  group.className = "task-config-group";
  heading.textContent = title;
  list.className = "task-config-list";

  tasks.forEach((task) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const text = document.createElement("span");

    label.className = "task-config";
    input.type = "checkbox";
    input.checked = character.taskConfig?.[kind]?.[task] !== false;
    input.addEventListener("change", () => toggleCharacterTask(character.id, kind, task, input.checked));
    text.textContent = task;

    label.append(input, text);
    list.append(label);
  });

  group.append(heading, list);
  return group;
}

function createTaskGroup(title, kind, tasks, character, card) {
  const group = document.createElement("section");
  const heading = document.createElement("h4");
  const checks = document.createElement("div");

  group.className = "task-group";
  checks.className = "checks";
  heading.textContent = title;

  tasks.forEach((task) => {
    const key = taskKey(kind, task);
    const label = document.createElement("label");
    const input = document.createElement("input");
    const text = document.createElement("span");

    label.className = `check-row${character.checks[key] ? " done" : ""}`;
    input.type = "checkbox";
    input.checked = Boolean(character.checks[key]);
    input.addEventListener("change", () => toggleTask(character.id, key, label, card));
    text.textContent = task;

    label.append(input, text);
    checks.append(label);
  });

  group.append(heading, checks);
  return group;
}

function renderFilters() {
  els.filterTabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.filter);
  });
}

function renderApiState() {
  els.apiKey.value = state.apiKey ? "저장된 API 키" : "";
  els.apiKey.placeholder = state.apiKey ? "새 JWT를 입력하면 교체됩니다" : "bearer 없이 JWT만 입력";
}

function renderRotationSummaryOnly() {
  if (!state.rotationPlan) return;
  const weekStart = parseLocalDate(state.rotationPlan.weekStart);
  const totalAssignments = state.rotationPlan.days.reduce((sum, day) => sum + day.assignments.length, 0);
  const totalChecks = totalAssignments * state.rotationTasks.length;
  els.rotationSummary.textContent = `${formatDateLabel(weekStart)} 시작 · ${totalAssignments}명 배정 · ${getRotationDoneCount()}/${totalChecks} 완료`;
}

function updateCharacterProgress(card, character) {
  if (!card) return;
  const percent = getCharacterPercent(character);
  card.querySelector(".progress-bar span").style.width = `${percent}%`;
  card.querySelector(".progress-wrap strong").textContent = `${percent}%`;
}

function updateRaidTotal(totalElement, character) {
  if (!totalElement) return;
  totalElement.textContent = `완료 수입 ${formatGold(getCharacterGold(character))} 골드`;
}

function render() {
  renderSummary();
  renderTaskLists();
  renderFilters();
  renderApiState();
  renderRotation();
  renderCharacters();
}

function getCharacterSubtitle(character) {
  const details = [];
  if (character.level) details.push(`아이템 레벨 ${character.level}`);
  if (character.server) details.push(character.server);
  if (character.className) details.push(character.className);
  if (character.goal) details.push(character.goal);
  return details.length ? details.join(" · ") : "아이템 레벨 미입력";
}

function formatGold(value) {
  return Number(value || 0).toLocaleString("ko-KR");
}

function getWednesdayStart(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const diff = (start.getDay() - 3 + 7) % 7;
  start.setDate(start.getDate() - diff);
  return { date: start, iso: toLocalIsoDate(start) };
}

function toLocalIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDateLabel(date) {
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function shuffledItems(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

function generateRotationPlan(slotsPerDay) {
  const start = getWednesdayStart(new Date());
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start.date);
    date.setDate(start.date.getDate() + index);
    return { date: toLocalIsoDate(date), assignments: [] };
  });
  const characters = shuffledItems(state.characters);

  characters.forEach((character, index) => {
    const dayIndex = Math.floor(index / slotsPerDay) % days.length;
    days[dayIndex].assignments.push({
      characterId: character.id,
      characterName: cleanCharacterName(character.name),
      level: character.level || "",
      goal: character.goal || "",
      tasks: normalizeRotationChecks({}, state.rotationTasks),
    });
  });

  state.rotationPlan = {
    weekStart: start.iso,
    slotsPerDay,
    createdAt: new Date().toISOString(),
    days,
  };

  saveState();
  render();
}

function toggleRotationTask(date, characterId, characterName, task, label) {
  if (!state.rotationPlan) return;
  const day = state.rotationPlan.days.find((item) => item.date === date);
  const assignment = day?.assignments.find((item) => item.characterId === characterId && item.characterName === characterName);
  if (!assignment) return;
  assignment.tasks = normalizeRotationChecks(assignment.tasks, state.rotationTasks);
  assignment.tasks[task] = !assignment.tasks[task];
  saveState();
  label?.classList.toggle("done", assignment.tasks[task]);
  renderRotationSummaryOnly();
}

function getRotationDoneCount() {
  if (!state.rotationPlan) return 0;
  return state.rotationPlan.days.reduce((total, day) => {
    return (
      total +
      day.assignments.reduce((dayTotal, assignment) => {
        return dayTotal + state.rotationTasks.filter((task) => assignment.tasks?.[task]).length;
      }, 0)
    );
  }, 0);
}

function addCharacter(name, level, profile = {}) {
  state.characters.push({
    id: crypto.randomUUID(),
    name: cleanCharacterName(name),
    level: level || extractLevel(name),
    server: profile.server || "",
    className: profile.className || "",
    goal: profile.goal || "",
    raids: createEmptyRaids(),
    taskConfig: normalizeTaskConfig({}, state.dailyTasks, state.weeklyTasks),
    checks: {},
  });
  saveState();
  render();
}

function upsertCharacterFromProfile(profile) {
  const profileName = cleanCharacterName(profile.name);
  const existing = state.characters.find((character) => character.name === profileName);

  if (existing) {
    existing.level = profile.level;
    existing.server = profile.server;
    existing.className = profile.className;
  } else {
    state.characters.push({
      id: crypto.randomUUID(),
      name: profileName,
      level: profile.level,
      server: profile.server,
      className: profile.className,
      goal: profile.goal || "",
      raids: createEmptyRaids(),
      taskConfig: normalizeTaskConfig({}, state.dailyTasks, state.weeklyTasks),
      checks: {},
    });
  }

  saveState();
  render();
}

function removeCharacter(id) {
  state.characters = state.characters.filter((character) => character.id !== id);
  saveState();
  render();
}

function updateCharacterMeta(characterId, level, goal, subtitleElement) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  character.level = level.trim();
  character.goal = goal.trim();
  if (subtitleElement) subtitleElement.textContent = getCharacterSubtitle(character);
  syncRotationAssignmentMeta(character);
  saveState();
}

function syncRotationAssignmentMeta(character) {
  if (!state.rotationPlan) return;
  state.rotationPlan.days.forEach((day) => {
    day.assignments.forEach((assignment) => {
      if (assignment.characterId !== character.id) return;
      assignment.goal = character.goal || "";
      assignment.level = character.level || "";
    });
  });
  renderRotation();
}

function addTask(kind, task) {
  const target = kind === "daily" ? state.dailyTasks : state.weeklyTasks;
  if (!task || target.includes(task)) return;
  target.push(task);
  state.characters.forEach((character) => {
    character.taskConfig = normalizeTaskConfig(character.taskConfig, state.dailyTasks, state.weeklyTasks);
    character.taskConfig[kind][task] = true;
  });
  saveState();
  render();
}

function removeTask(kind, task) {
  const target = kind === "daily" ? state.dailyTasks : state.weeklyTasks;
  const key = taskKey(kind, task);
  const index = target.indexOf(task);
  if (index === -1) return;

  target.splice(index, 1);
  state.characters.forEach((character) => {
    delete character.checks[key];
    delete character.taskConfig?.[kind]?.[task];
  });
  saveState();
  render();
}

function toggleCharacterTask(characterId, kind, task, enabled) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  character.taskConfig = normalizeTaskConfig(character.taskConfig, state.dailyTasks, state.weeklyTasks);
  character.taskConfig[kind][task] = enabled;
  if (!enabled) {
    character.checks[taskKey(kind, task)] = false;
  }
  saveState();
  render();
}

function toggleTask(characterId, key, label, card) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  character.checks[key] = !character.checks[key];
  saveState();
  label?.classList.toggle("done", character.checks[key]);
  updateCharacterProgress(card, character);
  renderSummary();
}

function toggleRaid(characterId, raidIndex, totalElement) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  character.raids = normalizeRaids(character.raids);
  character.raids[raidIndex].done = !character.raids[raidIndex].done;
  saveState();
  updateRaidTotal(totalElement, character);
  renderSummary();
}

function updateRaidSelection(characterId, raidIndex, raidName, checkbox, goldElement, totalElement) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  character.raids = normalizeRaids(character.raids);
  character.raids[raidIndex] = { name: raidName, done: false };
  saveState();
  checkbox.checked = false;
  checkbox.disabled = !raidName;
  goldElement.textContent = raidName ? formatGold(getRaidGold(raidName)) : "-";
  updateRaidTotal(totalElement, character);
  renderSummary();
}

function resetKind(kind) {
  const prefix = `${kind}:`;
  state.characters.forEach((character) => {
    Object.keys(character.checks).forEach((key) => {
      if (key.startsWith(prefix)) character.checks[key] = false;
    });
  });
  saveState();
  render();
}

function importSheetPreset() {
  state.raidCatalog = structuredClone(referenceRaidCatalog);
  state.rotationTasks = [...defaultRotationTasks];
  state.dailyTasks = ["카던", "가토", "낙원"];
  const raidByName = new Map(
    referenceCharacters.map(([name, raidNames, doneFlags]) => [
      getCharacterKey(name),
      { name, raidNames, doneFlags },
    ]),
  );
  const importedKeys = new Set();

  state.characters = referenceCharacterDetails.map(([name, goal]) => {
    const key = getCharacterKey(name);
    const raidConfig = raidByName.get(key);
    importedKeys.add(key);
    return createImportedCharacter(name, goal, raidConfig);
  });

  referenceCharacters.forEach(([name, raidNames, doneFlags]) => {
    const key = getCharacterKey(name);
    if (importedKeys.has(key)) return;
    state.characters.push(createImportedCharacter(name, "", { raidNames, doneFlags }));
  });

  state.rotationPlan = null;
  saveState();
  render();
  setApiStatus("스프레드시트의 캐릭터 목표, 레이드 구성, 골드표를 예시 데이터로 적용했습니다.", "success");
}

function createImportedCharacter(name, goal, raidConfig) {
  return {
    id: crypto.randomUUID(),
    name: cleanCharacterName(name),
    level: extractLevel(name),
    server: "",
    className: "",
    goal,
    raids: normalizeImportedRaids(raidConfig?.raidNames || [], raidConfig?.doneFlags || []),
    taskConfig: normalizeTaskConfig({}, state.dailyTasks, state.weeklyTasks),
    checks: {},
  };
}

function normalizeImportedRaids(raidNames, doneFlags) {
  const raids = raidNames.map((raidName, index) => ({
      name: raidName,
      done: Boolean(doneFlags[index]),
    }));
  while (raids.length < 3) raids.push({ name: "", done: false });
  return raids.slice(0, 3);
}

function extractLevel(text) {
  return text.match(/\((\d+)\)/)?.[1] || "";
}

function cleanCharacterName(text) {
  return String(text || "")
    .replace(/^\s*\d+\.\s*/, "")
    .replace(/^\s*\d+\s*::\s*/, "")
    .replace(/\([^)]*\)/g, "")
    .trim();
}

function getCharacterKey(text) {
  return cleanCharacterName(text)
    .replace(/\s+/g, "")
    .trim();
}

function normalizeApiKey(value) {
  return value.trim().replace(/^bearer\s+/i, "");
}

function setApiStatus(message, kind = "info") {
  els.apiStatus.textContent = message;
  els.apiStatus.dataset.kind = kind;
}

async function fetchCharacterProfile(characterName) {
  if (!state.apiKey) {
    throw new Error("API JWT를 먼저 저장해 주세요.");
  }

  const encodedName = encodeURIComponent(characterName);
  const apiUrl =
    location.protocol === "file:"
      ? `https://developer-lostark.game.onstove.com/armories/characters/${encodedName}/profiles`
      : `/api/lostark/characters/${encodedName}/profile`;
  const response = await fetch(apiUrl, {
    headers: {
      accept: "application/json",
      authorization: `bearer ${state.apiKey}`,
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error("API 키 인증에 실패했습니다. JWT가 맞는지 확인해 주세요.");
  }

  if (response.status === 404) {
    throw new Error("캐릭터를 찾지 못했습니다. 이름을 다시 확인해 주세요.");
  }

  if (response.status === 429) {
    throw new Error("요청이 너무 많습니다. 잠시 뒤 다시 시도해 주세요.");
  }

  if (!response.ok) {
    throw new Error(`API 요청에 실패했습니다. 상태 코드: ${response.status}`);
  }

  const profile = await response.json();
  if (!profile || !profile.CharacterName) {
    throw new Error("캐릭터 정보를 불러오지 못했습니다.");
  }

  return {
    name: profile.CharacterName,
    level: profile.ItemAvgLevel || "",
    server: profile.ServerName || "",
    className: profile.CharacterClassName || "",
  };
}

els.characterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = els.characterName.value.trim();
  const level = els.characterLevel.value.trim();
  if (!name) return;
  addCharacter(name, level);
  els.characterForm.reset();
  els.characterName.focus();
});

els.taskForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = form.querySelector("input");
    addTask(form.dataset.kind, input.value.trim());
    input.value = "";
  });
});

els.apiKeyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nextKey = normalizeApiKey(els.apiKey.value);
  if (!nextKey || nextKey === "저장된 API 키") {
    setApiStatus(state.apiKey ? "이미 API 키가 저장되어 있습니다." : "저장할 JWT를 입력해 주세요.", "info");
    renderApiState();
    return;
  }

  state.apiKey = nextKey;
  saveState();
  renderApiState();
  setApiStatus("API 키를 저장했습니다. 이제 캐릭터명을 검색할 수 있습니다.", "success");
});

els.clearApiKey.addEventListener("click", () => {
  state.apiKey = "";
  saveState();
  renderApiState();
  setApiStatus("저장된 API 키를 삭제했습니다.", "info");
});

els.importSheetPreset.addEventListener("click", importSheetPreset);

els.rotationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!state.characters.length) {
    setApiStatus("로테이션을 뽑으려면 캐릭터를 먼저 추가해 주세요.", "error");
    return;
  }

  const slotsPerDay = Math.max(1, Math.min(20, Number(els.rotationSlots.value || 5)));
  generateRotationPlan(slotsPerDay);
  setApiStatus("이번 주 일일 로테이션을 랜덤으로 뽑았습니다.", "success");
});

els.clearRotation.addEventListener("click", () => {
  state.rotationPlan = null;
  saveState();
  render();
  setApiStatus("일일 로테이션을 비웠습니다.", "info");
});

els.apiSearchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const characterName = els.apiCharacterName.value.trim();
  if (!characterName) return;

  const button = els.apiSearchForm.querySelector("button");
  button.disabled = true;
  setApiStatus(`${characterName} 정보를 불러오는 중입니다...`, "info");

  try {
    const profile = await fetchCharacterProfile(characterName);
    upsertCharacterFromProfile(profile);
    els.apiSearchForm.reset();
    setApiStatus(`${cleanCharacterName(profile.name)} 캐릭터를 추가하거나 최신 정보로 갱신했습니다.`, "success");
  } catch (error) {
    const isNetworkError = error instanceof TypeError;
    setApiStatus(
      isNetworkError
        ? "API에 연결하지 못했습니다. start.bat로 실행한 localhost 주소에서 다시 시도해 주세요."
        : error.message,
      "error",
    );
  } finally {
    button.disabled = false;
  }
});

els.filterTabs.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    saveState();
    render();
  });
});

els.resetDaily.addEventListener("click", () => resetKind("daily"));
els.resetWeekly.addEventListener("click", () => resetKind("weekly"));
els.restoreDefaults.addEventListener("click", () => {
  state.dailyTasks = [...defaultState.dailyTasks];
  state.weeklyTasks = [...defaultState.weeklyTasks];
  saveState();
  render();
});

render();
