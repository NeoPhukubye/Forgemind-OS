export interface MissionEvent {
  mission_id: string;
  agent_name: string;
  agent_icon: string;
  task_name: string;
  status: "pending" | "in_progress" | "completed" | "failed" | "awaiting_approval";
  content: string | null;
  chunk: string | null;
  timestamp: string;
  approval_prompt?: string;
}

export interface ApprovalResponse {
  mission_id: string;
  approved: boolean;
  feedback?: string;
}

export interface Mission {
  id: string;
  prompt: string;
  status: "queued" | "running" | "completed" | "failed" | "cancelled";
  websocket_url: string;
  created_at: string;
}

export interface AgentInfo {
  name: string;
  icon: string;
  task_name: string;
  role: string;
}

export const AGENTS: AgentInfo[] = [
  { name: "CEO Agent", icon: "\u{1F9E0}", task_name: "Vision & Strategy", role: "ceo" },
  { name: "Research Agent", icon: "\u{1F50D}", task_name: "Market Research", role: "research" },
  { name: "Product Manager", icon: "\u{1F4CB}", task_name: "Product Requirements", role: "product_manager" },
  { name: "UX Designer", icon: "\u{1F3A8}", task_name: "UX Design", role: "ux_designer" },
  { name: "System Architect", icon: "\u{1F3D7}\uFE0F", task_name: "System Architecture", role: "architect" },
  { name: "Software Engineer", icon: "\u{1F4BB}", task_name: "Implementation", role: "engineer" },
  { name: "QA Engineer", icon: "\u{1F9EA}", task_name: "Quality Assurance", role: "qa" },
  { name: "DevOps Engineer", icon: "\u{1F680}", task_name: "Deployment Plan", role: "devops" },
  { name: "Technical Writer", icon: "\u{1F4C4}", task_name: "Documentation", role: "technical_writer" },
  { name: "Growth Agent", icon: "\u{1F4C8}", task_name: "Growth Strategy", role: "growth" },
];
