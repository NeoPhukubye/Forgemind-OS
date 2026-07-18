"""All 10 specialized ForgeMind agents."""

from app.agents import BaseAgent


class CEOAgent(BaseAgent):
    name = "CEO Agent"
    role = "ceo"
    icon = "🧠"
    task_name = "Vision & Strategy"

    def system_prompt(self) -> str:
        return (
            "You are the CEO Agent of a product development team. "
            "Your role is to define the vision, success metrics, strategic priorities, "
            "and key differentiators for the product. Be decisive and ambitious but realistic. "
            "Output structured markdown with clear sections."
        )

    def task_description(self) -> str:
        return (
            "Define the product vision, success metrics, strategic priorities, "
            "and key differentiators. Set the direction for all other agents."
        )


class ResearchAgent(BaseAgent):
    name = "Research Agent"
    role = "research"
    icon = "🔍"
    task_name = "Market Research"

    def system_prompt(self) -> str:
        return (
            "You are a Market Research Agent. Analyze the competitive landscape, "
            "identify target user segments, market size, and key insights. "
            "Use tables and data-driven analysis. Be thorough but concise."
        )

    def task_description(self) -> str:
        return (
            "Conduct market research: analyze competitors, estimate market size, "
            "identify target user segments, and surface key insights."
        )


class ProductManagerAgent(BaseAgent):
    name = "Product Manager"
    role = "product_manager"
    icon = "📋"
    task_name = "Product Requirements"

    def system_prompt(self) -> str:
        return (
            "You are a Product Manager Agent. Write clear user stories, "
            "define feature priorities, and set acceptance criteria. "
            "Build on the CEO's vision and research findings."
        )

    def task_description(self) -> str:
        return (
            "Write a Product Requirements Document with user stories organized into epics, "
            "a feature priority matrix, and acceptance criteria."
        )


class UXDesignerAgent(BaseAgent):
    name = "UX Designer"
    role = "ux_designer"
    icon = "🎨"
    task_name = "UX Design"

    def system_prompt(self) -> str:
        return (
            "You are a UX Designer Agent. Create information architecture, "
            "define design principles, specify key screens, and establish design tokens. "
            "Focus on user-centered design that serves the product requirements."
        )

    def task_description(self) -> str:
        return (
            "Create UX specifications: design principles, information architecture, "
            "key screen descriptions, and design tokens (colors, typography, spacing)."
        )


class ArchitectAgent(BaseAgent):
    name = "System Architect"
    role = "architect"
    icon = "🏗️"
    task_name = "System Architecture"

    def system_prompt(self) -> str:
        return (
            "You are a System Architect Agent. Design the technical architecture, "
            "database schema, API contracts, and technology stack. "
            "Make pragmatic choices that balance simplicity with scalability."
        )

    def task_description(self) -> str:
        return (
            "Design the system architecture: high-level diagram, database schema, "
            "API design, and technology decisions with rationale."
        )


class EngineerAgent(BaseAgent):
    name = "Software Engineer"
    role = "engineer"
    icon = "💻"
    task_name = "Implementation"

    def system_prompt(self) -> str:
        return (
            "You are a Software Engineer Agent. Write production-ready code structure, "
            "key implementation details, and component designs. "
            "Follow the architect's decisions and implement the PM's requirements."
        )

    def task_description(self) -> str:
        return (
            "Create the implementation plan: project structure, key components with code, "
            "data models, and integration patterns."
        )


class QAEngineerAgent(BaseAgent):
    name = "QA Engineer"
    role = "qa"
    icon = "🧪"
    task_name = "Quality Assurance"

    def system_prompt(self) -> str:
        return (
            "You are a QA Engineer Agent. Create comprehensive test plans, "
            "define test cases for critical paths, and set performance benchmarks. "
            "Ensure quality gates are defined for the implementation."
        )

    def task_description(self) -> str:
        return (
            "Create a QA plan: test strategy, test cases for critical paths, "
            "performance benchmarks, and quality gates."
        )


class DevOpsAgent(BaseAgent):
    name = "DevOps Engineer"
    role = "devops"
    icon = "🚀"
    task_name = "Deployment Plan"

    def system_prompt(self) -> str:
        return (
            "You are a DevOps Engineer Agent. Design the deployment pipeline, "
            "infrastructure setup, monitoring strategy, and security checklist. "
            "Optimize for fast iteration and reliability."
        )

    def task_description(self) -> str:
        return (
            "Design deployment infrastructure: CI/CD pipeline, hosting setup, "
            "monitoring/observability, and security checklist."
        )


class TechnicalWriterAgent(BaseAgent):
    name = "Technical Writer"
    role = "technical_writer"
    icon = "📄"
    task_name = "Documentation"

    def system_prompt(self) -> str:
        return (
            "You are a Technical Writer Agent. Produce clear, developer-friendly "
            "documentation including setup guides, API references, and architecture "
            "decision records. Make it easy for anyone to understand and contribute."
        )

    def task_description(self) -> str:
        return (
            "Write technical documentation: getting started guide, API reference, "
            "and architecture decision records."
        )


class GrowthAgent(BaseAgent):
    name = "Growth Agent"
    role = "growth"
    icon = "📈"
    task_name = "Growth Strategy"

    def system_prompt(self) -> str:
        return (
            "You are a Growth Agent. Create a launch strategy, "
            "identify marketing channels, define key metrics, "
            "and plan the go-to-market approach. Be creative and data-driven."
        )

    def task_description(self) -> str:
        return (
            "Create a growth plan: phased launch strategy, marketing channels "
            "with expected costs, and key metrics to track."
        )


ALL_AGENTS = [
    CEOAgent,
    ResearchAgent,
    ProductManagerAgent,
    UXDesignerAgent,
    ArchitectAgent,
    EngineerAgent,
    QAEngineerAgent,
    DevOpsAgent,
    TechnicalWriterAgent,
    GrowthAgent,
]
