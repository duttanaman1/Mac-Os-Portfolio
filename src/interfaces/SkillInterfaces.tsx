export type IconType =
  | 'javascript'
  | 'typescript'
  | 'java'
  | 'springboot'
  | 'hibernate'
  | 'springcloud'
  | 'openapi'
  | 'webflux'
  | 'reactjs'
  | 'redux'
  | 'microfrontend'
  | 'tailwindcss'
  | 'cassandra'
  | 'postgresql'
  | 'redis'
  | 'kafka'
  | 'grpc'
  | 'camel'
  | 'kubernetes'
  | 'jenkins'
  | 'git'
  | 'aws'
  | 'tomcat'
  | 'docker'
  | 'cicd'
  | 'sonarqube'
  | 'claude'
  | 'oauth2'
  | 'copilot'
  | 'hashicorpvault'
  | 'blackduck'
  | 'microservices'
  | 'distributedsystem'
  | 'apigateway'
  | 'resilience4j'
  | 'blazemeter'
  | 'grafana'
  | 'elkstack'
  | 'prometheus'
  | 'jira'
  | 'confluence'
  | 'dynatrace'
  | 'splunk'
  | 'agile'
  | 'leadership'
  | 'documentation'
  | 'stakeholdermanagement'
  | 'python'
  | 'productthinking';

export type GlowColor = 'cyan' | 'purple' | 'blue' | 'green' | 'yellow' | 'pink' | 'red' | 'indigo' | 'orange' | 'black';

export interface SkillIconProps {
  type: IconType;
}

export interface SkillConfig {
  id: string;
  orbitRadius: number;
  size: number;
  speed: number;
  iconType: IconType;
  phaseShift: number;
  glowColor: GlowColor;
  label: string;
  orbitId: number; // Added to identify which orbit this skill belongs to
}


export interface OrbitingSkillProps {
  config: SkillConfig;
  angle: number;
}

export interface GlowingOrbitPathProps {
  radius: number;
  glowColor?: GlowColor;
  animationDelay?: number;
  isHovered?: boolean; // Added to control hover state
  orbitId: number; // Added to identify which orbit this is
  onHover: (orbitId: number, isHovered: boolean) => void; // Added callback for hover events
}