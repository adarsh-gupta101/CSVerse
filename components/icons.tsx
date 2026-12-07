import {
  Binary, Boxes, Network, Cpu, Database, Server, Layers, Puzzle, Braces, Coffee, Globe, Brain, Lock, GitBranch, Cloud,
  Workflow, Sigma, Terminal, Route, Hash, Waypoints, Container, Shapes, MemoryStick, Rocket, Atom, GraduationCap, Target,
  Cog, KeyRound, Microchip, Orbit, Library, Blocks, Component, Feather, Box, SquareFunction, Shield, Bot, Compass, Trophy,
  Zap, BookOpen, CloudCog, Leaf, Gamepad2, Smartphone, Triangle, FileCode2, Hexagon, type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  binary: Binary, boxes: Boxes, network: Network, cpu: Cpu, database: Database, server: Server, layers: Layers,
  puzzle: Puzzle, braces: Braces, coffee: Coffee, globe: Globe, brain: Brain, lock: Lock, git: GitBranch, cloud: Cloud,
  workflow: Workflow, sigma: Sigma, terminal: Terminal, route: Route, hash: Hash, waypoints: Waypoints,
  container: Container, shapes: Shapes, memory: MemoryStick, rocket: Rocket, atom: Atom, grad: GraduationCap,
  target: Target, cog: Cog, key: KeyRound, chip: Microchip, orbit: Orbit, library: Library, blocks: Blocks,
  component: Component, feather: Feather, box: Box, function: SquareFunction, shield: Shield, bot: Bot,
  compass: Compass, trophy: Trophy, zap: Zap, book: BookOpen, cloudcog: CloudCog, leaf: Leaf,
  gamepad: Gamepad2, smartphone: Smartphone, triangle: Triangle, filecode: FileCode2, hexagon: Hexagon,
};

export function Icon({ name, size = 18, className }: { name: string; size?: number; className?: string }) {
  const C = ICONS[name] ?? BookOpen;
  return <C size={size} className={className} strokeWidth={2} />;
}
