const perfState = {
  tab: "cockpit",
  domain: "全部",
  selectedType: "stage",
  selectedId: "M3",
};

const perfKpis = [
  ["当前阶段", "M3", "工程数据冻结，CAE 同步冻结"],
  ["关键属性", "5", "碰撞、操稳、经济性、人机、NVH"],
  ["目标矩阵", "18", "整车/系统/子系统目标"],
  ["DVP&R", "24", "台架、系统、整车、道路、环境舱、法规"],
  ["开放风险", "7", "P0/P1 风险优先关闭"],
];

const perfStages = [
  { id: "M5", title: "市场及产品洞察", status: "已完成", focus: "用户场景、竞品基线、关键属性策略", outputs: ["属性策略", "竞品性能基线", "法规清单"] },
  { id: "M4", title: "立项及目标冻结", status: "已完成", focus: "整车级和系统级性能目标冻结", outputs: ["性能目标书 V1", "目标分解矩阵", "初版 DVP&R"] },
  { id: "M3", title: "工程数据冻结", status: "进行中", focus: "目标下探到子系统/零部件，CAE 达成和风险收敛", outputs: ["工程数据冻结包", "CAE 签核报告", "风险和变更清单"] },
  { id: "M2", title: "样车验证", status: "未开始", focus: "台架、系统、整车、道路、环境舱、法规认证验证", outputs: ["试验报告", "CAE 相关性", "问题关闭证据"] },
  { id: "M1", title: "SOP", status: "未开始", focus: "量产准入、法规和关键属性签核", outputs: ["SOP 性能签核包", "DVP&R 完成状态", "质量放行"] },
  { id: "M0", title: "上市发布", status: "未开始", focus: "上市后性能监控和用户反馈闭环", outputs: ["上市复盘", "用户问题闭环", "下一代目标输入"] },
];

const priorities = [
  { rank: 1, domain: "碰撞安全", goal: "法规和安全零妥协", status: "CAE 预测中", risk: "前纵梁吸能路径和电池保护边界" },
  { rank: 2, domain: "操稳平顺", goal: "全尺寸 SUV 稳定、舒适、可控", status: "联合调试准备", risk: "操稳和平顺目标冲突" },
  { rank: 3, domain: "经济性", goal: "增程能耗、馈电油耗和热管理平衡", status: "目标分解中", risk: "热管理和能耗冲突" },
  { rank: 4, domain: "人机舒适", goal: "空间、储物、上下车、座椅舒适", status: "Package 校核", risk: "座椅舒适和布置空间冲突" },
  { rank: 5, domain: "NVH", goal: "路噪、增程介入、风噪和异响可控", status: "路径分析中", risk: "重量和隔振方案冲突" },
];

const workPackages = [
  ["目标下探", "将整车和系统目标下探到子系统/零部件", "目标矩阵 V2"],
  ["CAE 签核", "碰撞、刚度、模态、NVH、热管理、CFD、耐久、多体动力学、制动热衰退", "CAE 冻结包"],
  ["DVP&R 建立", "为每个目标绑定验证层级、样车配置、通过标准和报告编号", "DVP&R V1"],
  ["属性冲突", "建立操稳-平顺、经济性-热管理、NVH-重量等冲突清单", "属性平衡记录"],
  ["问题闭环", "P0/P1 风险进入根因、措施、验证和签核闭环", "问题关闭计划"],
];

const targets = [
  ["VP-SAF-001", "碰撞安全", "前纵梁吸能路径", "子系统", "法规达标", "CAE -3%", "-", "偏差", "车身/CAE"],
  ["VP-RH-002", "操稳平顺", "K&C 侧倾梯度", "系统", "目标冻结", "预测中", "-", "进行中", "底盘"],
  ["VP-ECO-003", "经济性", "馈电油耗", "整车", "目标冻结", "预测 +4%", "-", "风险", "动力/热管理"],
  ["VP-HMI-004", "人机舒适", "二排坐姿舒适", "系统", "目标冻结", "达成", "-", "通过", "内饰/总布置"],
  ["VP-NVH-005", "NVH", "增程介入噪声", "整车", "目标冻结", "预测 +2 dB", "-", "偏差", "NVH/动力"],
  ["VP-THM-006", "热管理", "高温快充温升", "系统", "目标冻结", "预测中", "-", "进行中", "热管理/电池"],
  ["VP-AERO-007", "空气动力学", "整车风阻", "整车", "目标冻结", "CFD 预测", "-", "进行中", "CFD/造型"],
];

const conflicts = [
  ["操稳 vs 平顺", "操稳平顺", "底盘、轮胎、车身、座椅", "悬架衬套和阻尼方案需要联合调试", "M2 样车联合调试计划"],
  ["经济性 vs 热管理", "经济性", "动力、电池、热管理、标定", "空调舒适和增程能耗存在边界冲突", "能量流分析和环境舱验证"],
  ["碰撞安全 vs 重量", "碰撞安全", "车身、安全、电池、采购", "吸能结构加强带来重量风险", "轻量化收益和碰撞风险量化"],
  ["NVH vs 重量", "NVH", "NVH、车身、内饰、采购", "隔振和吸声方案影响重量成本", "主客观 NVH 评价和重量评审"],
];

const caeRows = [
  ["CAE-SAF-001", "碰撞安全", "正碰/偏置碰", "LS-DYNA", "CAD M3.1", "偏差", "M2 实车碰撞相关性"],
  ["CAE-RH-002", "操稳平顺", "多体动力学", "CarSim", "K&C V1", "进行中", "M2 主客观评价"],
  ["CAE-NVH-003", "NVH", "模态/路径分析", "Nastran", "BIW M3", "偏差", "M2 路噪/增程介入测试"],
  ["CAE-THM-004", "热管理", "高温热平衡", "GT-Suite", "热管理 V2", "进行中", "环境舱相关性"],
  ["CAE-AERO-005", "空气动力学", "风阻/冷却流场", "CFD", "造型 CAS", "通过", "风洞试验"],
];

const dvprRows = [
  ["DVP-SAF-001", "碰撞安全", "正碰/侧碰/柱碰", "法规认证", "VP 样车", "未开始", "法规通过"],
  ["DVP-RH-002", "操稳平顺", "操稳和平顺主客观评价", "整车道路", "EP/VP 样车", "计划中", "主客观达标"],
  ["DVP-ECO-003", "经济性", "CLTC/WLTC/馈电油耗", "整车道路", "EP/VP 样车", "计划中", "目标偏差 <= 3%"],
  ["DVP-NVH-004", "NVH", "路噪、风噪、增程介入噪声", "整车道路", "EP 样车", "计划中", "目标达成"],
  ["DVP-THM-005", "热管理", "高低温空调和电池热平衡", "环境舱", "VP 样车", "未开始", "热安全和舒适达标"],
];

const issues = [
  ["P1", "碰撞安全", "前纵梁吸能路径偏差", "车身/CAE", "待根因", "M3 关闭计划"],
  ["P1", "NVH", "增程介入噪声预测偏高", "NVH/动力", "整改中", "M2 复测"],
  ["P2", "经济性", "高温空调能耗影响续航", "热管理/动力", "分析中", "环境舱验证"],
  ["P2", "操稳平顺", "坏路冲击舒适性风险", "底盘/座椅", "联合调试", "M2 样车评价"],
];

const raciRows = [
  ["性能目标书", "A/R", "C", "C", "C", "C", "C", "C", "I"],
  ["目标分解矩阵", "A/R", "C", "R", "C", "C", "I", "I", "C"],
  ["属性冲突管理", "A/R", "C", "R", "C", "C", "C", "C", "I"],
  ["CAE 预测", "C", "I", "C", "A/R", "I", "I", "I", "I"],
  ["DVP&R 制定", "A/R", "C", "R", "C", "R", "C", "I", "C"],
  ["样车验证", "C", "C", "C", "C", "A/R", "C", "I", "C"],
  ["问题闭环", "A", "C", "R", "C", "C", "C", "C", "C"],
  ["阶段门签核", "A/R", "A/R", "C", "C", "C", "C", "C", "I"],
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function tone(status) {
  if (["已完成", "通过", "A/R", "达成"].includes(status)) return "status-pass";
  if (["进行中", "计划中", "预测中", "联合调试"].includes(status)) return "status-progress";
  if (["偏差", "风险", "整改中", "分析中"].includes(status)) return "status-warn";
  if (status === "P1") return "status-blocked";
  return "status-pending";
}

function rowsByDomain(rows, index) {
  if (perfState.domain === "全部") return rows;
  return rows.filter((row) => row[index] === perfState.domain);
}

function renderKpis() {
  $("[data-perf-kpis]").innerHTML = perfKpis
    .map(([label, value, note]) => `<article class="perf-kpi"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`)
    .join("");
}

function renderGates() {
  $("[data-perf-gates]").innerHTML = perfStages
    .map(
      (stage) => `
        <button class="perf-gate ${perfState.selectedType === "stage" && perfState.selectedId === stage.id ? "active" : ""}" type="button" data-select-stage="${stage.id}">
          <span class="status-chip ${tone(stage.status)}">${stage.status}</span>
          <strong>${stage.id} ${stage.title}</strong>
          <span>${stage.focus}</span>
        </button>
      `
    )
    .join("");
}

function renderPriorities() {
  $("[data-priority-stack]").innerHTML = priorities
    .map(
      (item) => `
        <article class="priority-item">
          <header><strong>${item.rank}. ${item.domain}</strong><span class="status-chip ${tone(item.status)}">${item.status}</span></header>
          <p>${item.goal}</p>
          <p>风险：${item.risk}</p>
        </article>
      `
    )
    .join("");
}

function renderWorkPackages() {
  $("[data-work-packages]").innerHTML = workPackages
    .map(
      ([name, desc, output]) => `
        <article class="work-package">
          <header><strong>${name}</strong><span class="status-chip status-progress">${output}</span></header>
          <p>${desc}</p>
        </article>
      `
    )
    .join("");
}

function table(container, head, rows, cls = "") {
  $(container).innerHTML = `
    <div class="perf-table-head ${cls}">${head.map((cell) => `<span>${cell}</span>`).join("")}</div>
    ${rows.map((row) => `<div class="perf-table-row ${cls}">${row.map((cell) => `<span class="${String(cell).startsWith("P") ? `status-chip ${tone(cell)}` : ""}">${cell}</span>`).join("")}</div>`).join("")}
  `;
}

function renderTables() {
  table("[data-target-table]", ["编号", "属性域", "指标", "层级", "目标", "预测", "实测", "状态", "责任"], rowsByDomain(targets, 1));
  table("[data-cae-table]", ["编号", "属性域", "工况/模型", "工具", "数据版本", "状态", "相关性"], rowsByDomain(caeRows, 1));
  table("[data-dvpr-table]", ["编号", "属性域", "验证项目", "层级", "样车", "状态", "通过标准"], rowsByDomain(dvprRows, 1));
  table("[data-raci-table]", ["工作项", "整车性能", "项目", "系统", "CAE", "试验", "质量", "制造", "采购/供应商"], raciRows);
}

function renderConflicts() {
  $("[data-conflict-grid]").innerHTML = rowsByDomain(conflicts, 1)
    .map(
      ([title, domain, teams, risk, decision]) => `
        <article class="conflict-card">
          <header><strong>${title}</strong><span class="system-tag ${domain}">${domain}</span></header>
          <p>涉及团队：${teams}</p>
          <p>冲突描述：${risk}</p>
          <p>关闭方式：${decision}</p>
        </article>
      `
    )
    .join("");
}

function renderIssues() {
  $("[data-performance-issues]").innerHTML = rowsByDomain(issues, 1)
    .map(
      ([level, domain, title, owner, state, close]) => `
        <article class="perf-issue">
          <header><strong>${title}</strong><span class="status-chip ${tone(level)}">${level}</span></header>
          <p>属性域：${domain}</p>
          <p>责任：${owner}</p>
          <p>状态：${state} · ${close}</p>
        </article>
      `
    )
    .join("");
}

function renderDetail() {
  const stage = perfStages.find((item) => item.id === perfState.selectedId) || perfStages[2];
  $("[data-perf-detail-type]").textContent = "阶段门";
  $("[data-perf-detail-title]").textContent = `${stage.id} ${stage.title}`;
  $("[data-perf-detail-body]").innerHTML = `
    <section class="detail-section">
      <h3>阶段目标</h3>
      <p>${stage.focus}</p>
    </section>
    <section class="detail-section">
      <h3>关键输出</h3>
      <ul class="detail-bullets">${stage.outputs.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="detail-section">
      <h3>关闭标准</h3>
      <ul class="detail-bullets">
        <li>目标矩阵状态可追踪</li>
        <li>DVP&R 条目绑定目标和责任人</li>
        <li>P0/P1 风险有关闭计划</li>
        <li>阶段门交付物完成评审签核</li>
      </ul>
    </section>
  `;
}

function renderAll() {
  renderKpis();
  renderGates();
  renderPriorities();
  renderWorkPackages();
  renderTables();
  renderConflicts();
  renderIssues();
  renderDetail();
}

function setTab(tab) {
  perfState.tab = tab;
  $$("[data-perf-tab]").forEach((button) => button.classList.toggle("active", button.dataset.perfTab === tab));
  $$("[data-perf-panel]").forEach((panel) => panel.classList.toggle("active", panel.dataset.perfPanel === tab));
  history.replaceState(null, "", `#${tab}`);
}

document.addEventListener("click", (event) => {
  const tabButton = event.target.closest("[data-perf-tab]");
  if (tabButton) setTab(tabButton.dataset.perfTab);

  const stageButton = event.target.closest("[data-select-stage]");
  if (stageButton) {
    perfState.selectedType = "stage";
    perfState.selectedId = stageButton.dataset.selectStage;
    renderAll();
  }

  if (event.target.closest("[data-export-workflow]")) {
    const toast = $("[data-toast]");
    toast.textContent = "评审包字段已整理，可基于当前页面导出阶段门材料。";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  }
});

$("[data-domain-filter]").addEventListener("change", (event) => {
  perfState.domain = event.target.value;
  renderAll();
});

const validTabs = ["cockpit", "targets", "integration", "cae", "dvpr", "issues", "raci"];
const initialTab = location.hash.replace("#", "");
if (validTabs.includes(initialTab)) setTab(initialTab);
renderAll();
