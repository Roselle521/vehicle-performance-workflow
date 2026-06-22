const stages = [
  { id: "G1", title: "目标冻结", date: "2024-05-10", status: "done", label: "已通过" },
  { id: "G2", title: "Package", date: "2024-06-20", status: "done", label: "已通过" },
  { id: "G3", title: "概念冻结", date: "2024-08-15", status: "done", label: "已通过" },
  { id: "G4", title: "CAD 冻结", date: "2024-10-30", status: "done", label: "已通过" },
  { id: "G5", title: "CAE 达标", date: "2025-01-15", status: "current", label: "进行中" },
  { id: "G6", title: "工装发布", date: "2025-03-20", status: "pending", label: "未开始" },
  { id: "G7", title: "工程样车", date: "2025-05-30", status: "pending", label: "未开始" },
  { id: "G8", title: "量产验证", date: "2025-07-15", status: "pending", label: "未开始" },
  { id: "G9", title: "SOP", date: "2025-09-30", status: "pending", label: "未开始" },
];

const kpis = [
  { id: "gate", title: "Gate 状态", value: "G5", unit: "", sub: "CAE 达标", tone: "primary", progress: 68 },
  { id: "risk", title: "高风险问题", value: "23", unit: "", sub: "较上周 +5", tone: "warning", progress: 46 },
  { id: "cae", title: "CAE 达成率", value: "87", unit: "%", sub: "目标 90%", tone: "success", progress: 87 },
  { id: "dvp", title: "DVP&R 完成率", value: "76", unit: "%", sub: "计划 82%", tone: "success", progress: 76 },
  { id: "release", title: "发布进度", value: "46", unit: "%", sub: "计划 48%", tone: "primary", progress: 46 },
];

const tasks = [
  {
    id: "T-1023",
    title: "前纵梁局部强度验证",
    lane: "CAE 整改",
    system: "车身",
    owner: "周强",
    dept: "结构安全部",
    status: "进行中",
    priority: "高",
    progress: 65,
    due: "2025-05-28",
    cad: "SID-2107_A",
    cae: "SIM-3011_A",
    evidence: "DVP-3011",
  },
  {
    id: "T-1045",
    title: "电池包支架安装刚度分析",
    lane: "CAE 待分析",
    system: "电池",
    owner: "孙悦",
    dept: "性能集成部",
    status: "进行中",
    priority: "中",
    progress: 40,
    due: "2025-05-30",
    cad: "BAT-1420_C",
    cae: "SIM-3090_B",
    evidence: "DVP-3024",
  },
  {
    id: "T-1066",
    title: "前悬下控制臂耐久验证",
    lane: "样件准备",
    system: "底盘",
    owner: "刘洋",
    dept: "试验验证部",
    status: "测试中",
    priority: "中",
    progress: 70,
    due: "2025-06-05",
    cad: "CHS-7731_B",
    cae: "SIM-3188_A",
    evidence: "DVP-3098",
  },
  {
    id: "T-1091",
    title: "电池热管理性能验证",
    lane: "实车验证",
    system: "热管理",
    owner: "王敏",
    dept: "试验验证部",
    status: "进行中",
    priority: "中",
    progress: 35,
    due: "2025-06-06",
    cad: "THM-2088_D",
    cae: "SIM-3220_C",
    evidence: "DVP-3110",
  },
  {
    id: "T-1130",
    title: "路噪目标达成验证",
    lane: "CAE 整改",
    system: "NVH",
    owner: "李想",
    dept: "性能集成部",
    status: "进行中",
    priority: "高",
    progress: 50,
    due: "2025-06-10",
    cad: "NVH-0901_A",
    cae: "SIM-3254_A",
    evidence: "DVP-3142",
  },
  {
    id: "T-1144",
    title: "侧碰侵入量优化方案",
    lane: "概念方案",
    system: "车身",
    owner: "陈航",
    dept: "结构安全部",
    status: "阻塞",
    priority: "高",
    progress: 28,
    due: "2025-05-24",
    cad: "BIW-4112_B",
    cae: "SIM-3280_A",
    evidence: "DVP-3167",
  },
  {
    id: "T-1160",
    title: "焊点疲劳复核",
    lane: "CAD 建模",
    system: "车身",
    owner: "赵林",
    dept: "结构安全部",
    status: "进行中",
    priority: "中",
    progress: 55,
    due: "2025-06-12",
    cad: "BIW-4201_C",
    cae: "SIM-3301_A",
    evidence: "DVP-3180",
  },
  {
    id: "T-1192",
    title: "法规包络数据复查",
    lane: "已关闭",
    system: "车身",
    owner: "周强",
    dept: "结构安全部",
    status: "已关闭",
    priority: "低",
    progress: 100,
    due: "2025-05-18",
    cad: "PKG-1002_F",
    cae: "SIM-3002_D",
    evidence: "DVP-3002",
  },
];

const validations = [
  {
    id: "REQ-BIW-015",
    item: "前纵梁局部强度",
    system: "车身",
    sim: "-5.9%",
    test: "-",
    deviation: "偏差",
    owner: "周强",
    status: "偏差",
    standard: "静强度安全系数 >= 1.25",
  },
  {
    id: "REQ-BAT-022",
    item: "电池包安装点刚度",
    system: "电池",
    sim: "-4.2%",
    test: "-",
    deviation: "偏差",
    owner: "孙悦",
    status: "偏差",
    standard: "局部刚度 >= 目标值 95%",
  },
  {
    id: "REQ-BIW-033",
    item: "白车身扭转刚度",
    system: "车身",
    sim: "-10.5%",
    test: "-",
    deviation: "偏差",
    owner: "陈航",
    status: "阻塞",
    standard: "扭转刚度 >= 目标值 90%",
  },
  {
    id: "REQ-NVH-041",
    item: "整车车内噪声 100km/h",
    system: "NVH",
    sim: "-",
    test: "+2.1 dB(A)",
    deviation: "通过",
    owner: "李想",
    status: "通过",
    standard: "车内噪声 <= 目标 + 2.5 dB(A)",
  },
  {
    id: "REQ-THM-028",
    item: "电池高温快充温升",
    system: "热管理",
    sim: "+3.8°C",
    test: "复测中",
    deviation: "复测中",
    owner: "王敏",
    status: "复测中",
    standard: "温升低于边界阈值",
  },
];

const issues = [
  {
    id: "RISK-1023",
    title: "前纵梁局部强度偏差",
    system: "车身",
    owner: "周强",
    priority: "高",
    state: "待根因",
    due: "2025-05-28",
  },
  {
    id: "RISK-1045",
    title: "白车身扭转刚度偏差",
    system: "车身",
    owner: "陈航",
    priority: "中",
    state: "整改中",
    due: "2025-06-03",
  },
  {
    id: "RISK-1066",
    title: "路噪目标未达成",
    system: "NVH",
    owner: "李想",
    priority: "中",
    state: "验证中",
    due: "2025-06-10",
  },
];

const releaseItems = [
  { id: "REQ", label: "需求冻结", value: 100, state: "done" },
  { id: "CAD", label: "CAD 冻结", value: 100, state: "done" },
  { id: "CAE", label: "CAE 达标", value: 87, state: "progress" },
  { id: "DVP", label: "DVP&R 完成", value: 76, state: "progress" },
  { id: "ISS", label: "问题关闭", value: 65, state: "warning" },
  { id: "MFG", label: "工艺就绪", value: 40, state: "pending" },
];

const state = {
  activeLayer: "overview",
  selectedType: "gate",
  selectedId: "G5",
  route: "overview",
  search: "",
  system: "全部系统",
  stage: "全部阶段",
  dept: "全部部门",
  taskFilter: "全部",
  validationFilter: "全部",
  issueFilter: "全部",
  project: "EV-Platform X3",
  density: "compact",
};

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => [...document.querySelectorAll(selector)];

const routes = {
  overview: { layer: "overview", system: "全部系统", selectedType: "gate", selectedId: "G5" },
  gate: { layer: "overview", system: "全部系统", selectedType: "gate", selectedId: "G5" },
  tasks: { layer: "tasks", system: "全部系统" },
  cad: { layer: "tasks", system: "车身" },
  validation: { layer: "validation", system: "全部系统" },
  cae: { layer: "validation", system: "车身" },
  dvpr: { layer: "validation", system: "全部系统" },
  issues: { layer: "issues", system: "全部系统" },
  release: { layer: "release", system: "全部系统" },
};

function routeFromLocation() {
  const hashRoute = window.location.hash.replace("#", "").trim();
  return routes[hashRoute] ? hashRoute : "overview";
}

function statusClass(status) {
  if (["已通过", "通过", "已关闭", "done"].includes(status)) return "status-pass";
  if (["进行中", "测试中", "复测中", "progress", "current"].includes(status)) return "status-progress";
  if (["偏差", "整改中", "warning"].includes(status)) return "status-warn";
  if (["阻塞", "待根因"].includes(status)) return "status-blocked";
  return "status-pending";
}

function priorityClass(priority) {
  if (priority === "高") return "priority-high";
  if (priority === "中") return "priority-mid";
  return "priority-low";
}

function matchesSearch(item) {
  if (!state.search) return true;
  const text = Object.values(item).join(" ").toLowerCase();
  return text.includes(state.search.toLowerCase());
}

function matchesSystem(item) {
  return state.system === "全部系统" || item.system === state.system;
}

function matchesDept(item) {
  return state.dept === "全部部门" || item.dept === state.dept;
}

function filteredTasks() {
  return tasks.filter((task) => {
    const taskFilter =
      state.taskFilter === "全部" ||
      task.priority === state.taskFilter ||
      task.status === state.taskFilter;
    return matchesSearch(task) && matchesSystem(task) && matchesDept(task) && taskFilter;
  });
}

function filteredValidations() {
  return validations.filter((item) => {
    const filter = state.validationFilter === "全部" || item.status === state.validationFilter;
    return matchesSearch(item) && matchesSystem(item) && filter;
  });
}

function filteredIssues() {
  return issues.filter((issue) => {
    const filter =
      state.issueFilter === "全部" ||
      issue.priority === state.issueFilter ||
      issue.state === state.issueFilter;
    return matchesSearch(issue) && matchesSystem(issue) && filter;
  });
}

function progressBar(value, tone = "primary") {
  const color = tone === "teal" ? "var(--teal)" : tone === "amber" ? "var(--amber)" : "var(--primary)";
  return `<div class="progress-line"><span style="width:${value}%; background:${color}"></span></div>`;
}

function renderKpis() {
  qs("[data-kpi-grid]").innerHTML = kpis
    .map(
      (kpi) => `
        <article class="kpi-card ${kpi.tone === "warning" ? "warning" : ""} ${kpi.tone === "success" ? "success" : ""}">
          <header>
            <span>${kpi.title}</span>
            <span class="icon icon-${kpi.id === "risk" ? "audio-lines" : "compass"}" aria-hidden="true"></span>
          </header>
          <div class="kpi-value">${kpi.value}<small>${kpi.unit}</small></div>
          <div class="kpi-sub">
            <span>${kpi.sub}</span>
            <span>${kpi.progress}%</span>
          </div>
          <div class="mini-progress"><span style="width:${kpi.progress}%"></span></div>
        </article>
      `
    )
    .join("");
}

function renderTimeline() {
  qs("[data-stage-timeline]").innerHTML = stages
    .map(
      (stage) => `
        <button class="gate-node ${stage.status} ${state.selectedType === "gate" && state.selectedId === stage.id ? "active" : ""}" type="button" data-select-gate="${stage.id}">
          <strong>${stage.id} ${stage.title}</strong>
          <span class="date">${stage.date}</span>
          <span class="gate-dot"></span>
          <span class="status-chip ${statusClass(stage.label)}">${stage.label}</span>
        </button>
      `
    )
    .join("");
}

function renderOverviewTasks() {
  const visible = filteredTasks().slice(0, 5);
  qs("[data-overview-tasks]").innerHTML =
    visible
      .map(
        (task) => `
        <button class="table-row" type="button" data-select-task="${task.id}">
          <span class="system-tag ${task.system}">${task.system}</span>
          <strong class="row-title">${task.title}</strong>
          <span class="owner-cell"><span class="avatar">${task.owner.slice(0, 1)}</span>${task.owner}</span>
          <span class="status-chip ${statusClass(task.status)}">${task.status}</span>
          <span>${task.due}</span>
        </button>
      `
      )
      .join("") || `<p class="empty-inline">没有符合筛选条件的任务。</p>`;
}

function renderValidationPreview() {
  qs("[data-validation-preview]").innerHTML =
    filteredValidations()
      .slice(0, 4)
      .map(
        (item) => `
        <button class="matrix-row" type="button" data-select-validation="${item.id}">
          <strong class="row-title">${item.item}</strong>
          <span>${item.sim} / ${item.test}</span>
          <span>${item.owner}</span>
          <span class="status-chip ${statusClass(item.status)}">${item.status}</span>
        </button>
      `
      )
      .join("") || `<p class="empty-inline">没有符合筛选条件的验证项。</p>`;
}

function renderReleaseStrip() {
  const score = Math.round(releaseItems.reduce((sum, item) => sum + item.value, 0) / releaseItems.length);
  qs("[data-readiness-score]").textContent = `${score}%`;
  qs("[data-release-strip]").innerHTML = releaseItems
    .map(
      (item) => `
        <button class="release-item" type="button" data-select-release="${item.id}">
          <span class="status-chip ${statusClass(item.state)}">${item.state === "done" ? "完成" : item.state === "progress" ? "进行中" : item.state === "warning" ? "风险" : "待启动"}</span>
          <strong>${item.label}</strong>
          <span>${item.value}%</span>
        </button>
      `
    )
    .join("");
}

function renderKanban() {
  const lanes = ["概念方案", "CAD 建模", "CAE 待分析", "CAE 整改", "样件准备", "实车验证", "已关闭"];
  const data = filteredTasks();
  qs("[data-kanban-board]").innerHTML = lanes
    .map((lane) => {
      const laneTasks = data.filter((task) => task.lane === lane);
      return `
        <section class="kanban-lane">
          <header class="lane-header">
            <strong>${lane}</strong>
            <span class="count-pill">${laneTasks.length}</span>
          </header>
          <div class="task-stack">
            ${
              laneTasks
                .map(
                  (task) => `
                  <button class="task-card ${state.selectedType === "task" && state.selectedId === task.id ? "selected" : ""}" type="button" data-select-task="${task.id}">
                    <div class="task-meta">
                      <span class="system-tag ${task.system}">${task.system}</span>
                      <span class="priority-chip ${priorityClass(task.priority)}">${task.priority}</span>
                    </div>
                    <h3>${task.title}</h3>
                    ${progressBar(task.progress, task.progress > 70 ? "teal" : task.priority === "高" ? "amber" : "primary")}
                    <div class="task-footer">
                      <span class="owner-cell"><span class="avatar">${task.owner.slice(0, 1)}</span>${task.owner}</span>
                      <span>${task.due}</span>
                    </div>
                  </button>
                `
                )
                .join("") || `<p class="empty-lane">暂无任务</p>`
            }
          </div>
        </section>
      `;
    })
    .join("");
}

function renderValidationTable() {
  qs("[data-validation-table]").innerHTML = `
    <div class="matrix-head">
      <span>需求编号</span>
      <span>验证项</span>
      <span>仿真结果</span>
      <span>实车结果</span>
      <span>偏差</span>
      <span>责任人</span>
      <span>关闭标准</span>
    </div>
    ${filteredValidations()
      .map(
        (item) => `
        <button class="matrix-data-row" type="button" data-select-validation="${item.id}">
          <strong>${item.id}</strong>
          <span>${item.item}</span>
          <span>${item.sim}</span>
          <span>${item.test}</span>
          <span class="status-chip ${statusClass(item.status)}">${item.status}</span>
          <span>${item.owner}</span>
          <span>${item.standard}</span>
        </button>
      `
      )
      .join("")}
  `;
}

function renderIssues() {
  const data = filteredIssues();
  qs("[data-open-issue-count]").textContent = String(data.length);
  qs("[data-issue-list]").innerHTML =
    data
      .map(
        (issue) => `
        <button class="issue-row" type="button" data-select-issue="${issue.id}">
          <span class="issue-title">
            <strong>${issue.title}</strong>
            <span>${issue.id} · ${issue.system} · ${issue.due}</span>
          </span>
          <span class="priority-chip ${priorityClass(issue.priority)}">${issue.priority}</span>
          <span class="status-chip ${statusClass(issue.state)}">${issue.state}</span>
          <span class="owner-cell"><span class="avatar">${issue.owner.slice(0, 1)}</span>${issue.owner}</span>
        </button>
      `
      )
      .join("") || `<p class="empty-inline">没有符合筛选条件的问题。</p>`;

  qs("[data-closure-steps]").innerHTML = [
    ["01", "根因分析", "3 项等待结构/CAE 联合评审", "进行中"],
    ["02", "永久措施", "2 项方案已进入 CAD 修改", "整改中"],
    ["03", "样件验证", "1 项等待样件到件", "复测中"],
    ["04", "关闭评审", "本周计划关闭 5 项", "待确认"],
  ]
    .map(
      ([index, title, desc, status]) => `
        <div class="closure-step">
          <span class="step-index">${index}</span>
          <span><strong>${title}</strong><span>${desc}</span></span>
          <span class="status-chip ${statusClass(status)}">${status}</span>
        </div>
      `
    )
    .join("");
}

function renderRelease() {
  qs("[data-release-decision]").innerHTML = `
    <article class="decision-card">
      <strong>11 / 14</strong>
      <span>Gate 检查清单完成</span>
    </article>
    <article class="decision-card">
      <strong>3</strong>
      <span>未关闭高风险项</span>
    </article>
    <article class="decision-card">
      <strong>2025-01-15</strong>
      <span>下一次评审</span>
    </article>
    <article class="decision-card">
      <strong>71%</strong>
      <span>整体发布就绪度</span>
    </article>
  `;

  qs("[data-release-checklist]").innerHTML = releaseItems
    .map(
      (item) => `
        <div class="release-check-row">
          <span class="check-box ${item.value === 100 ? "done" : ""}">${item.value === 100 ? "✓" : ""}</span>
          <span><strong>${item.label}</strong><br><small>目标 90% · 当前 ${item.value}%</small></span>
          <span class="status-chip ${statusClass(item.state)}">${item.value === 100 ? "通过" : item.state === "warning" ? "风险" : "推进中"}</span>
        </div>
      `
    )
    .join("");
}

function selectedData() {
  if (state.selectedType === "gate") return stages.find((item) => item.id === state.selectedId);
  if (state.selectedType === "task") return tasks.find((item) => item.id === state.selectedId);
  if (state.selectedType === "validation") return validations.find((item) => item.id === state.selectedId);
  if (state.selectedType === "issue") return issues.find((item) => item.id === state.selectedId);
  if (state.selectedType === "release") return releaseItems.find((item) => item.id === state.selectedId);
  return stages[4];
}

function renderDetail() {
  const data = selectedData();
  const detailType = {
    gate: "阶段门",
    task: "任务",
    validation: "验证项",
    issue: "问题",
    release: "准入项",
  }[state.selectedType];
  qs("[data-detail-type]").textContent = detailType;
  qs("[data-detail-title]").textContent =
    state.selectedType === "gate"
      ? `${data.id} ${data.title}`
      : state.selectedType === "release"
        ? data.label
        : data.title || data.item;

  if (state.selectedType === "gate") {
    qs("[data-detail-body]").innerHTML = `
      <section class="detail-section">
        <h3>Gate 检查清单</h3>
        <div class="detail-kv">
          <div><span>计划评审日</span><strong>${data.date}</strong></div>
          <div><span>优先级</span><strong>P1</strong></div>
          <div><span>检查项</span><strong>11 / 14</strong></div>
          <div><span>状态</span><strong>${data.label}</strong></div>
        </div>
      </section>
      <section class="detail-section">
        <h3>关联证据</h3>
        ${evidenceMarkup(["CAD 版本 SID-2107_A", "CAE 版本 SIM-3011_A", "DVP&R 项目 DVP-3011", "试验报告 REP-202501"])}
      </section>
      <section class="detail-section">
        <h3>未解决风险</h3>
        ${riskMarkup()}
      </section>
      ${detailActions()}
    `;
    return;
  }

  if (state.selectedType === "task") {
    qs("[data-detail-body]").innerHTML = `
      <section class="detail-section">
        <h3>任务信息</h3>
        <div class="detail-kv">
          <div><span>任务编号</span><strong>${data.id}</strong></div>
          <div><span>所属系统</span><strong>${data.system}</strong></div>
          <div><span>责任人</span><strong>${data.owner}</strong></div>
          <div><span>计划完成</span><strong>${data.due}</strong></div>
          <div><span>当前进度</span><strong>${data.progress}%</strong></div>
        </div>
      </section>
      <section class="detail-section">
        <h3>工程数据</h3>
        ${evidenceMarkup([`CAD 版本 ${data.cad}`, `CAE 模型 ${data.cae}`, `DVP&R 项目 ${data.evidence}`])}
      </section>
      <section class="detail-section">
        <h3>下一步</h3>
        <div class="detail-kv">
          <div><span>动作</span><strong>完成 CAE 复算并提交评审</strong></div>
          <div><span>阻塞</span><strong>${data.status === "阻塞" ? "材料数据未确认" : "无"}</strong></div>
        </div>
      </section>
      ${detailActions()}
    `;
    return;
  }

  if (state.selectedType === "validation") {
    qs("[data-detail-body]").innerHTML = `
      <section class="detail-section">
        <h3>验证结果</h3>
        <div class="detail-kv">
          <div><span>需求编号</span><strong>${data.id}</strong></div>
          <div><span>仿真结果</span><strong>${data.sim}</strong></div>
          <div><span>实车结果</span><strong>${data.test}</strong></div>
          <div><span>状态</span><strong>${data.status}</strong></div>
        </div>
      </section>
      <section class="detail-section">
        <h3>关闭标准</h3>
        <p>${data.standard}</p>
      </section>
      <section class="detail-section">
        <h3>纠正措施</h3>
        ${riskMarkup(["复核边界条件", "确认材料曲线", "输出 CAD 修改建议"])}
      </section>
      ${detailActions()}
    `;
    return;
  }

  if (state.selectedType === "issue") {
    qs("[data-detail-body]").innerHTML = `
      <section class="detail-section">
        <h3>问题状态</h3>
        <div class="detail-kv">
          <div><span>问题编号</span><strong>${data.id}</strong></div>
          <div><span>所属系统</span><strong>${data.system}</strong></div>
          <div><span>优先级</span><strong>${data.priority}</strong></div>
          <div><span>责任人</span><strong>${data.owner}</strong></div>
          <div><span>关闭日期</span><strong>${data.due}</strong></div>
        </div>
      </section>
      <section class="detail-section">
        <h3>闭环路径</h3>
        ${riskMarkup(["根因分析", "永久措施", "样件验证", "关闭评审"])}
      </section>
      ${detailActions()}
    `;
    return;
  }

  qs("[data-detail-body]").innerHTML = `
    <section class="detail-section">
      <h3>准入状态</h3>
      <div class="detail-kv">
        <div><span>完成度</span><strong>${data.value}%</strong></div>
        <div><span>目标</span><strong>90%</strong></div>
        <div><span>状态</span><strong>${data.state}</strong></div>
      </div>
    </section>
    <section class="detail-section">
      <h3>决策建议</h3>
      <p>${data.value >= 90 ? "满足当前发布准入条件。" : "继续推进未完成项，评审前完成证据补齐。"}</p>
    </section>
    ${detailActions()}
  `;
}

function evidenceMarkup(items) {
  return `<div class="evidence-list">${items
    .map((item) => `<span class="evidence-item"><strong>${item}</strong><span>查看</span></span>`)
    .join("")}</div>`;
}

function riskMarkup(items = ["前纵梁局部强度偏差", "白车身扭转刚度偏差", "路噪目标未达成"]) {
  return `<div class="risk-list">${items
    .map((item, index) => `<div class="risk-item"><strong>${item}</strong><span class="priority-chip ${index === 0 ? "priority-high" : "priority-mid"}">${index === 0 ? "高" : "中"}</span></div>`)
    .join("")}</div>`;
}

function detailActions() {
  return `
    <div class="detail-actions">
      <button class="secondary-button" type="button" data-start-change>发起变更</button>
      <button class="primary-button" type="button" data-approve-release>批准通过</button>
    </div>
  `;
}

function setLayer(layer, sourceButton = null) {
  state.activeLayer = layer;
  qsa("[data-layer]").forEach((node) => node.classList.toggle("active", node.dataset.layer === layer));
  qsa(".layer-tabs [data-layer-target]").forEach((button) => {
    button.classList.toggle("active", button.dataset.layerTarget === layer);
  });
  qsa(".side-nav [data-layer-target]").forEach((button) => {
    if (sourceButton && sourceButton.closest(".side-nav")) {
      button.classList.toggle("active", button === sourceButton);
      return;
    }
    const isRouteMatch =
      button.dataset.route === state.route || (state.route === "validation" && button.dataset.route === "dvpr");
    const isDefaultNav =
      !routes[state.route] && button.dataset.layerTarget === layer && !button.dataset.focusGate && !button.dataset.systemFilter;
    button.classList.toggle("active", isRouteMatch || isDefaultNav);
  });
  qsa("[data-route]").forEach((button) => {
    if (button.closest(".side-nav")) return;
    const route = button.dataset.route;
    const config = routes[route];
    const isTopLayerRoute = config && config.layer === layer && button.closest(".layer-tabs");
    const isExactNonTabRoute = route === state.route && !button.closest(".layer-tabs");
    const isTopActive =
      button.closest(".layer-tabs") &&
      ((state.route === route) ||
        (state.route === "cad" && route === "tasks") ||
        (["cae", "dvpr"].includes(state.route) && route === "validation"));
    button.classList.toggle("active", isTopActive || isExactNonTabRoute || (!button.closest(".layer-tabs") && isTopLayerRoute));
  });
  if (window.innerWidth <= 1240) qs(".detail-panel").classList.add("hidden");
}

function navigateToRoute(route, sourceButton = null, updateUrl = true) {
  const config = routes[route] || routes.overview;
  state.route = routes[route] ? route : "overview";
  state.system = config.system;
  qs("[data-global-system]").value = state.system;
  if (config.selectedType && config.selectedId) {
    state.selectedType = config.selectedType;
    state.selectedId = config.selectedId;
  }
  setLayer(config.layer, sourceButton);
  renderAll();
  if (updateUrl && window.location.hash !== `#${state.route}`) {
    window.history.pushState(null, "", `#${state.route}`);
  }
}

function selectItem(type, id) {
  state.selectedType = type;
  state.selectedId = id;
  qs(".detail-panel").classList.remove("hidden");
  renderAll();
}

function showToast(message) {
  const toast = qs("[data-toast]");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderAll() {
  renderKpis();
  renderTimeline();
  renderOverviewTasks();
  renderValidationPreview();
  renderReleaseStrip();
  renderKanban();
  renderValidationTable();
  renderIssues();
  renderRelease();
  renderDetail();
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;

    if (target.dataset.layerTarget) {
      const route = target.dataset.route || target.dataset.layerTarget;
      navigateToRoute(route, target);
      if (target.dataset.focusGate) selectItem("gate", target.dataset.focusGate);
      if (target.dataset.systemFilter) {
        state.system = target.dataset.systemFilter;
        qs("[data-global-system]").value = state.system;
      }
      renderAll();
    }
    if (target.dataset.selectGate) selectItem("gate", target.dataset.selectGate);
    if (target.dataset.selectTask) selectItem("task", target.dataset.selectTask);
    if (target.dataset.selectValidation) selectItem("validation", target.dataset.selectValidation);
    if (target.dataset.selectIssue) selectItem("issue", target.dataset.selectIssue);
    if (target.dataset.selectRelease) selectItem("release", target.dataset.selectRelease);
    if (target.dataset.closeDetail !== undefined) qs(".detail-panel").classList.add("hidden");
    if (target.dataset.collapseSidebar !== undefined) document.body.classList.toggle("sidebar-collapsed");
    if (target.dataset.projectMenu !== undefined) qs("[data-project-options]").classList.toggle("open");
    if (target.dataset.projectOption) {
      state.project = target.dataset.projectOption;
      qs("[data-project-menu] span").textContent = state.project;
      qs("[data-project-options]").classList.remove("open");
      showToast(`已切换到 ${state.project}`);
    }
    if (target.dataset.newIssue !== undefined) qs("[data-modal]").showModal();
    if (target.dataset.closeModal !== undefined) qs("[data-modal]").close();
    if (target.dataset.startChange !== undefined) showToast("已创建工程变更草稿，等待影响分析。");
    if (target.dataset.approveRelease !== undefined) showToast("Gateway 决策已记录：批准通过。");
    if (target.dataset.showNotifications !== undefined) showToast("12 条通知：3 条高风险问题需要处理。");
    if (target.dataset.openHelp !== undefined) showToast("帮助中心：阶段门、DVP&R、问题闭环说明已打开。");
    if (target.dataset.openProfile !== undefined) showToast("当前用户：赵文祥，项目主任工程师。");
    if (target.dataset.exportReport !== undefined) showToast("验证矩阵报告已生成。");
    if (target.dataset.openPerformance !== undefined) window.location.href = "performance-workflow.html";
    if (target.dataset.density) {
      state.density = target.dataset.density;
      qsa("[data-density]").forEach((button) => button.classList.toggle("active", button === target));
      qs("[data-stage-timeline]").classList.toggle("expanded", state.density === "expanded");
      showToast(state.density === "expanded" ? "阶段门已切换为展开视图。" : "阶段门已切换为紧凑视图。");
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".project-select")) qs("[data-project-options]").classList.remove("open");
  });

  qs("[data-search]").addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderAll();
  });

  qs("[data-global-system]").addEventListener("change", (event) => {
    state.system = event.target.value;
    renderAll();
  });

  qs("[data-global-stage]").addEventListener("change", (event) => {
    state.stage = event.target.value;
    if (state.stage !== "全部阶段") selectItem("gate", state.stage);
    renderAll();
  });

  qs("[data-global-dept]").addEventListener("change", (event) => {
    state.dept = event.target.value;
    renderAll();
  });

  qs("[data-task-filter]").addEventListener("change", (event) => {
    state.taskFilter = event.target.value;
    renderKanban();
  });

  qs("[data-validation-filter]").addEventListener("change", (event) => {
    state.validationFilter = event.target.value;
    renderValidationTable();
  });

  qs("[data-issue-filter]").addEventListener("change", (event) => {
    state.issueFilter = event.target.value;
    renderIssues();
  });

  qs("[data-modal-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    issues.unshift({
      id: `RISK-${1200 + issues.length}`,
      title: form.get("title"),
      system: form.get("system"),
      owner: form.get("owner"),
      priority: form.get("priority"),
      state: "待根因",
      due: "2025-06-18",
    });
    qs("[data-modal]").close();
    setLayer("issues");
    selectItem("issue", issues[0].id);
    showToast("新问题已登记，并进入待根因队列。");
  });

  window.addEventListener("hashchange", () => {
    navigateToRoute(routeFromLocation(), null, false);
  });
}

bindEvents();
navigateToRoute(routeFromLocation(), null, false);
if (window.innerWidth <= 1240) qs(".detail-panel").classList.add("hidden");
