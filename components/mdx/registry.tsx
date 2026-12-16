import Link from "next/link";
import type { ComponentProps } from "react";
import { Pre, CodeTabs, Tabs } from "./code";
import { Callout, QA, Interview, KeyPoints, BigO, Steps, Cards, Card, Compare, Figure, Problems, Definition, WhenToUse } from "./blocks";
import { LeetCodeProblems, LeetCodeIndex, LeetCodeStats } from "./leetcode";
import * as D from "@/components/diagrams";
import { SortingVisualizer } from "@/components/viz/sorting";
import { BinarySearchViz, TwoPointersViz, SlidingWindowViz, MonotonicStackViz, LinkedListReverseViz } from "@/components/viz/arrays";
import { GraphTraversalViz, BSTPlayground } from "@/components/viz/graphs";
import { PipelineViz, CacheSimulator, TcpHandshakeViz, PageReplacementViz, EventLoopViz } from "@/components/viz/systems";
import { PidViz, ArmViz, DiffDriveViz, KalmanViz, ParticleFilterViz, GridPlannerViz, PurePursuitViz } from "@/components/viz/robotics";

function A({ href = "", ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...rest} />;
  return <a href={href} target="_blank" rel="noreferrer" {...rest} />;
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}

export const mdxComponents = {
  pre: Pre,
  a: A,
  table: Table,
  // blocks
  Callout, QA, Interview, KeyPoints, BigO, Steps, Cards, Card, Compare, Figure, Problems, Definition, WhenToUse,
  LeetCodeProblems, LeetCodeIndex, LeetCodeStats,
  CodeTabs, Tabs,
  // diagrams
  ...D,
  // interactive
  SortingVisualizer, BinarySearchViz, TwoPointersViz, SlidingWindowViz, MonotonicStackViz, LinkedListReverseViz,
  GraphTraversalViz, BSTPlayground, PipelineViz, CacheSimulator, TcpHandshakeViz, PageReplacementViz, EventLoopViz,
  PidViz, ArmViz, DiffDriveViz, KalmanViz, ParticleFilterViz, GridPlannerViz, PurePursuitViz,
};
