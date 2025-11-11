import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import MPInformation from "../views/MPInformation.vue";
import MTTRHistory from "../views/MTTRHistory.vue";
import MachineHistory from "../views/MachineHistory.vue";
import DrawingAndManual from "../views/DrawingAndManual.vue";
import ElementAnalysisChart from "../views/ElementAnalysisChart.vue";
import OPL from "../views/OPL.vue";
import WorkInstruction from "../views/WorkInstruction.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
    meta: { title: "Home", icon: "material-symbols:home-outline", priority: 1 },
  },
  {
    path: "/mp_information/:line",
    name: "MP Information",
    component: MPInformation,
    meta: { title: "MP<br>Information", icon: "ix:machine-c", priority: 2 },
  },
  {
    path: "/mttr_history",
    name: "MTTR History",
    component: MTTRHistory,
    meta: { title: "MTTR<br>History", icon: "ix:machine-c", priority: 3 },
  },
  {
    path: "/drawing_and_manual",
    name: "Drawing & Manual",
    component: DrawingAndManual,
    meta: { title: "Drawing &<br>Manual", icon: "ix:drawing-document", priority: 4 },
  },
  {
    path: "/machine_history",
    name: "Machine History",
    component: MachineHistory,
    meta: { title: "Machine<br>History", icon: "ix:machine-a", priority: 5 },
  },
  {
    path: "/element_analysis_chart",
    name: "Element Analysis Chart",
    component: ElementAnalysisChart,
    meta: { title: "EAC", icon: "clarity:new-line", priority: 6 },
  },
  {
    path: "/opl",
    name: "OPL (One Point Lesson)",
    component: OPL,
    meta: { title: "OPL", icon: "clarity:new-line", priority: 7 },
  },
  {
    path: "/work_instruction",
    name: "Work Instruction",
    component: WorkInstruction,
    meta: { title: "Work<br>Instruction", icon: "clarity:new-line", priority: 8 },
  },
//   {
//     path: "/machine",
//     name: "Machine",
//     // component: HomeView,
//     meta: { title: "Machine", icon: "hugeicons:brain-02" },
//   },
//   {
//     path: "/trouble",
//     name: "Trouble",
//     // component: HomeView,
//     meta: { title: "Trouble", icon: "gridicons:notice" },
//   },
//   {
//     path: "/learning",
//     name: "Learning",
//     // component: HomeView,
//     meta: { title: "Home", icon: "cil:book" },
//   },
//   {
//     path: "/spare_part",
//     name: "Spare Part",
//     // component: HomeView,
//     meta: { title: "Spare Part", icon: "arcticons:yamaha-parts-catalogue" },
//   },
//   {
//     path: "/tool",
//     name: "Tool",
//     // component: HomeView,
//     meta: { title: "Tool", icon: "jam:tools-f" },
//   },
//   {
//     path: "/fault_list",
//     name: "Fault List",
//     // component: HomeView,
//     meta: { title: "Fault List", icon: "famicons:list-outline" },
//   },
//   {
//     path: "/role_admin",
//     name: "Role Admin",
//     // component: HomeView,
//     meta: { title: "Role Admin", icon: "clarity:administrator-line" },
//   },
//   {
//     path: "/sus_sim",
//     name: "SUS Sim",
//     // component: HomeView,
//     meta: { title: "SUS Sim", icon: "tabler:settings-search" },
//   },
  //   {
  //     path: "/about",
  //     name: "About",
  //     component: AboutView,
  //     meta: { title: "About", icon: "mdi:about" },
  //   },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
