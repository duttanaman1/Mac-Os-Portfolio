import { GlowColor, SkillConfig } from "@/interfaces/SkillInterfaces";
// --- Configuration for the Orbiting Skills ---

export const glowColors: Record<GlowColor, string> = {
  cyan: "#06b6d4",
  purple: "#a855f7",
  blue: "#3b82f6",
  green: "#22c55e",
  yellow: "#eab308",
  pink: "#ec4899",
  red: "#ef4444",
  indigo: "#6366f1",
  orange: "#f97316",
  black: "#ffffff", // Black glow is white
};

export const skillsOrbitConfig: SkillConfig[] = [
  // orbitId: 1 — 6 elements | step = (2π/6) = 60° apart
  {
    id: "java",
    orbitRadius: 100,
    size: 40,
    speed: 0.25,
    iconType: "java",
    phaseShift: 0,                        // 0°
    glowColor: "blue",
    label: "Java",
    orbitId: 1,
  },
  {
    id: "springboot",
    orbitRadius: 100,
    size: 40,
    speed: 0.25,
    iconType: "springboot",
    phaseShift: (2 * Math.PI) / 6,        // 60°
    glowColor: "blue",
    label: "Spring Boot",
    orbitId: 1,
  },
  {
    id: "reactjs",
    orbitRadius: 100,
    size: 40,
    speed: 0.25,
    iconType: "reactjs",
    phaseShift: (2 * 2 * Math.PI) / 6,    // 120°
    glowColor: "red",
    label: "React JS",
    orbitId: 1,
  },
  {
    id: "typescript",
    orbitRadius: 100,
    size: 40,
    speed: 0.25,
    iconType: "typescript",
    phaseShift: (3 * 2 * Math.PI) / 6,    // 200°
    glowColor: "red",
    label: "TypeScript",
    orbitId: 1,
  },
  {
    id: "cassandra",
    orbitRadius: 100,
    size: 35,
    speed: 0.25,
    iconType: "cassandra",
    phaseShift: (4 * 2 * Math.PI) / 6,    // 240°
    glowColor: "green",
    label: "Cassandra",
    orbitId: 1,
  },
  {
    id: "postgresql",
    orbitRadius: 100,
    size: 35,
    speed: 0.25,
    iconType: "postgresql",
    phaseShift: (5 * 2 * Math.PI) / 6,    // 300°
    glowColor: "green",
    label: "PostgreSQL",
    orbitId: 1,
  },

  // orbitId: 2 — 11 elements | step = (2π/11) ≈ 32.7° apart
  {
    id: "Hibernate",
    orbitRadius: 200,
    size: 40,
    speed: -0.2,
    iconType: "hibernate",
    phaseShift: 0,                          // 0°
    glowColor: "blue",
    label: "Hibernate",
    orbitId: 2,
  },
  {
    id: "springcloud",
    orbitRadius: 200,
    size: 40,
    speed: -0.2,
    iconType: "springcloud",
    phaseShift: (1 * 2 * Math.PI) / 11,    // 32.7°
    glowColor: "blue",
    label: "Spring Cloud",
    orbitId: 2,
  },
  {
    id: "javascript",
    orbitRadius: 200,
    size: 40,
    speed: -0.2,
    iconType: "javascript",
    phaseShift: (2 * 2 * Math.PI) / 11,    // 65.5°
    glowColor: "red",
    label: "JavaScript",
    orbitId: 2,
  },
  {
    id: "redux",
    orbitRadius: 200,
    size: 40,
    speed: -0.2,
    iconType: "redux",
    phaseShift: (3 * 2 * Math.PI) / 11,    // 98.2°
    glowColor: "red",
    label: "Redux",
    orbitId: 2,
  },
  {
    id: "microfrontend",
    orbitRadius: 200,
    size: 40,
    speed: -0.2,
    iconType: "microfrontend",
    phaseShift: (4 * 2 * Math.PI) / 11,    // 130.9°
    glowColor: "red",
    label: "Micro Frontends",
    orbitId: 2,
  },
  {
    id: "redis",
    orbitRadius: 200,
    size: 35,
    speed: -0.2,
    iconType: "redis",
    phaseShift: (5 * 2 * Math.PI) / 11,    // 163.6°
    glowColor: "green",
    label: "Redis",
    orbitId: 2,
  },
  {
    id: "kafka",
    orbitRadius: 200,
    size: 35,
    speed: -0.2,
    iconType: "kafka",
    phaseShift: (6 * 2 * Math.PI) / 11,    // 196.4°
    glowColor: "orange",
    label: "Kafka",
    orbitId: 2,
  },
  {
    id: "microservices",
    orbitRadius: 200,
    size: 25,
    speed: -0.2,
    iconType: "microservices",
    phaseShift: (7 * 2 * Math.PI) / 11,    // 229.1°
    glowColor: "purple",
    label: "Microservices",
    orbitId: 2,
  },
  {
    id: "distributedsystem",
    orbitRadius: 200,
    size: 25,
    speed: -0.2,
    iconType: "distributedsystem",
    phaseShift: (8 * 2 * Math.PI) / 11,    // 261.8°
    glowColor: "purple",
    label: "Distributed Systems",
    orbitId: 2,
  },
  {
    id: "claude",
    orbitRadius: 200,
    size: 25,
    speed: -0.2,
    iconType: "claude",
    phaseShift: (9 * 2 * Math.PI) / 11,    // 294.5°
    glowColor: "yellow",
    label: "Claude AI",
    orbitId: 2,
  },
  {
    id: "blazemeter",
    orbitRadius: 200,
    size: 25,
    speed: -0.2,
    iconType: "blazemeter",
    phaseShift: (10 * 2 * Math.PI) / 11,   // 327.3°
    glowColor: "yellow",
    label: "Blazemeter",
    orbitId: 2,
  },

  // orbitId: 3 — 15 elements | step = (2π/15) = 24° apart
  {
    id: "openapi",
    orbitRadius: 280,
    size: 40,
    speed: 0.15,
    iconType: "openapi",
    phaseShift: 0,                          // 0°
    glowColor: "blue",
    label: "OpenAPI/Swagger",
    orbitId: 3,
  },
  {
    id: "webflux",
    orbitRadius: 280,
    size: 40,
    speed: 0.15,
    iconType: "webflux",
    phaseShift: (1 * 2 * Math.PI) / 15,    // 24°
    glowColor: "blue",
    label: "WebFlux",
    orbitId: 3,
  },
  {
    id: "grpc",
    orbitRadius: 280,
    size: 35,
    speed: 0.15,
    iconType: "grpc",
    phaseShift: (2 * 2 * Math.PI) / 15,    // 48°
    glowColor: "orange",
    label: "gRPC",
    orbitId: 3,
  },
  {
    id: "camel",
    orbitRadius: 280,
    size: 35,
    speed: 0.15,
    iconType: "camel",
    phaseShift: (3 * 2 * Math.PI) / 15,    // 72°
    glowColor: "orange",
    label: "Apache Camel",
    orbitId: 3,
  },
  {
    id: "docker",
    orbitRadius: 280,
    size: 30,
    speed: 0.15,
    iconType: "docker",
    phaseShift: (4 * 2 * Math.PI) / 15,    // 96°
    glowColor: "orange",
    label: "Docker",
    orbitId: 3,
  },
  {
    id: "kubernetes",
    orbitRadius: 280,
    size: 30,
    speed: 0.15,
    iconType: "kubernetes",
    phaseShift: (5 * 2 * Math.PI) / 15,    // 120°
    glowColor: "orange",
    label: "Kubernetes",
    orbitId: 3,
  },
  {
    id: "jenkins",
    orbitRadius: 280,
    size: 30,
    speed: 0.15,
    iconType: "jenkins",
    phaseShift: (6 * 2 * Math.PI) / 15,    // 144°
    glowColor: "orange",
    label: "Jenkins",
    orbitId: 3,
  },
  {
    id: "apigateway",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "apigateway",
    phaseShift: (7 * 2 * Math.PI) / 15,    // 168°
    glowColor: "purple",
    label: "API Gateway",
    orbitId: 3,
  },
  {
    id: "resilience4j",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "resilience4j",
    phaseShift: (8 * 2 * Math.PI) / 15,    // 192°
    glowColor: "purple",
    label: "Resilience4j",
    orbitId: 3,
  },
  {
    id: "copilot",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "copilot",
    phaseShift: (9 * 2 * Math.PI) / 15,    // 216°
    glowColor: "yellow",
    label: "GitHub Copilot",
    orbitId: 3,
  },
  {
    id: "hashicorpvault",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "hashicorpvault",
    phaseShift: (10 * 2 * Math.PI) / 15,   // 240°
    glowColor: "yellow",
    label: "HashiCorp Vault",
    orbitId: 3,
  },
  {
    id: "oauth2",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "oauth2",
    phaseShift: (11 * 2 * Math.PI) / 15,   // 264°
    glowColor: "yellow",
    label: "OAuth 2.0",
    orbitId: 3,
  },
  {
    id: "grafana",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "grafana",
    phaseShift: (12 * 2 * Math.PI) / 15,   // 288°
    glowColor: "yellow",
    label: "Grafana",
    orbitId: 3,
  },
  {
    id: "prometheus",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "prometheus",
    phaseShift: (13 * 2 * Math.PI) / 15,   // 312°
    glowColor: "yellow",
    label: "Prometheus",
    orbitId: 3,
  },
  {
    id: "elkstack",
    orbitRadius: 280,
    size: 25,
    speed: 0.15,
    iconType: "elkstack",
    phaseShift: (14 * 2 * Math.PI) / 15,   // 336°
    glowColor: "yellow",
    label: "ELK Stack",
    orbitId: 3,
  },

  // orbitId: 4 — 17 elements | step = (2π/17) ≈ 21.2° apart
  {
    id: "tailwindcss",
    orbitRadius: 380,
    size: 40,
    speed: -0.1,
    iconType: "tailwindcss",
    phaseShift: 0,                          // 0°
    glowColor: "red",
    label: "Tailwind CSS",
    orbitId: 4,
  },
  {
    id: "aws",
    orbitRadius: 380,
    size: 30,
    speed: -0.1,
    iconType: "aws",
    phaseShift: (1 * 2 * Math.PI) / 17,    // 21.2°
    glowColor: "orange",
    label: "AWS",
    orbitId: 4,
  },
  {
    id: "git",
    orbitRadius: 380,
    size: 30,
    speed: -0.1,
    iconType: "git",
    phaseShift: (2 * 2 * Math.PI) / 17,    // 42.4°
    glowColor: "orange",
    label: "Git",
    orbitId: 4,
  },
  {
    id: "tomcat",
    orbitRadius: 380,
    size: 30,
    speed: -0.1,
    iconType: "tomcat",
    phaseShift: (3 * 2 * Math.PI) / 17,    // 63.5°
    glowColor: "red",
    label: "Tomcat",
    orbitId: 4,
  },
  {
    id: "cicd",
    orbitRadius: 380,
    size: 30,
    speed: -0.1,
    iconType: "cicd",
    phaseShift: (4 * 2 * Math.PI) / 17,    // 84.7°
    glowColor: "orange",
    label: "CI/CD",
    orbitId: 4,
  },
  {
    id: "sonarqube",
    orbitRadius: 380,
    size: 30,
    speed: -0.1,
    iconType: "sonarqube",
    phaseShift: (5 * 2 * Math.PI) / 17,    // 105.9°
    glowColor: "orange",
    label: "SonarQube",
    orbitId: 4,
  },
  {
    id: "blackduck",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "blackduck",
    phaseShift: (6 * 2 * Math.PI) / 17,    // 127.1°
    glowColor: "yellow",
    label: "BlackDuck",
    orbitId: 4,
  },
  {
    id: "jira",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "jira",
    phaseShift: (7 * 2 * Math.PI) / 17,    // 148.2°
    glowColor: "yellow",
    label: "Jira",
    orbitId: 4,
  },
  {
    id: "confluence",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "confluence",
    phaseShift: (8 * 2 * Math.PI) / 17,    // 169.4°
    glowColor: "yellow",
    label: "Confluence",
    orbitId: 4,
  },
  {
    id: "dynatrace",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "dynatrace",
    phaseShift: (9 * 2 * Math.PI) / 17,    // 190.6°
    glowColor: "yellow",
    label: "Dynatrace",
    orbitId: 4,
  },
  {
    id: "splunk",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "splunk",
    phaseShift: (10 * 2 * Math.PI) / 17,   // 211.8°
    glowColor: "yellow",
    label: "Splunk",
    orbitId: 4,
  },
  {
    id: "agile",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "agile",
    phaseShift: (11 * 2 * Math.PI) / 17,   // 232.9°
    glowColor: "cyan",
    label: "Agile",
    orbitId: 4,
  },
  {
    id: "leadership",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "leadership",
    phaseShift: (12 * 2 * Math.PI) / 17,   // 254.1°
    glowColor: "cyan",
    label: "Leadership",
    orbitId: 4,
  },
  {
    id: "documentation",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "documentation",
    phaseShift: (13 * 2 * Math.PI) / 17,   // 275.3°
    glowColor: "cyan",
    label: "Documentation",
    orbitId: 4,
  },
  {
    id: "stakeholdermanagement",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "stakeholdermanagement",
    phaseShift: (14 * 2 * Math.PI) / 17,   // 296.5°
    glowColor: "cyan",
    label: "Stakeholder Management",
    orbitId: 4,
  },
  {
    id: "productthinking",
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "productthinking",
    phaseShift: (15 * 2 * Math.PI) / 17,   // 317.6°
    glowColor: "cyan",
    label: "Product Thinking",
    orbitId: 4,
  },
  {
    id: "agile",   // if you have a 17th item add it here
    orbitRadius: 380,
    size: 25,
    speed: -0.1,
    iconType: "agile",
    phaseShift: (16 * 2 * Math.PI) / 17,   // 338.8°
    glowColor: "cyan",
    label: "Agile",
    orbitId: 4,
  },
];