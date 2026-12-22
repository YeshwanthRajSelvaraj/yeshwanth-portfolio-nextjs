import { ArrowUpRight } from "lucide-react";

const systems = [
  {
    "name": "Feed Ranker",
    "repo": "feed-ranker",
    "stack": "Rust",
    "metric": "183 ms",
    "detail": "Median CLI runtime over 30 runs, including data generation. The ranker scored 23,344 candidates from 50,000 synthetic posts.",
    "action": "Change the weight of comments and reshares to see why two posts swap places.",
    "anchor": "benchmarks"
  },
  {
    "name": "ShardKV",
    "repo": "shardkv",
    "stack": "Go / gRPC",
    "metric": "7.87 µs",
    "detail": "Median replicated write across three in-memory benchmark runs. Network and disk time are excluded.",
    "action": "Take a replica offline, write a value and watch the next read repair the stale copy.",
    "anchor": "benchmarks"
  },
  {
    "name": "StreamForge",
    "repo": "streamforge",
    "stack": "Java / Kafka / Redis",
    "metric": "8 replays skipped",
    "detail": "After a consumer restart, Redis counted 1,000 updates from 1,008 deliveries. The median duplicate check took 586 µs over loopback.",
    "action": "Step through the recorded crash and compare guarded counters with naive counting.",
    "anchor": "recovery-test-and-benchmark"
  },
  {
    "name": "VectorCore",
    "repo": "vectorcore",
    "stack": "Rust / WebAssembly",
    "metric": "94.5% recall@10",
    "detail": "Across 200 queries on 10,000 synthetic vectors, median search time was 222 µs at beam width 80 versus 672 µs for an exact scan.",
    "action": "Widen the graph search and inspect which neighbors it recovers.",
    "anchor": "measurements"
  },
  {
    "name": "EdgePilot",
    "repo": "edgepilot",
    "stack": "Go / Python / Kubernetes",
    "metric": "18.31 ms",
    "detail": "Median planning time for 1,000 synthetic jobs on 500 nodes across three runs. Snapshot parsing is excluded.",
    "action": "Compare modeled costs under two placement policies, then simulate a node outage.",
    "anchor": "benchmark"
  },
  {
    "name": "ModelServe",
    "repo": "modelserve",
    "stack": "Python / FastAPI / ONNX",
    "metric": "961.6 requests/s",
    "detail": "At eight requests per wave, a batch limit of four beat 504 requests/s for individual calls in a local ASGI test without network traffic.",
    "action": "Explore nine recorded load settings and try the digit classifier in your browser.",
    "anchor": "benchmark"
  }
];

export default function Systems() {
  return (
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {systems.map(({ name, repo, stack, metric, detail, action, anchor }) => {
        const source = "https://github.com/YeshwanthRajSelvaraj/" + repo;
        return (
          <article key={repo} className="flex flex-col rounded-xl border border-hairline bg-panel/40 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-signal">{stack}</p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-parchment">{name}</h3>
            <p className="mt-3 leading-relaxed text-slate">{action}</p>
            <div className="my-6 border-l-2 border-signal pl-4">
              <strong className="font-display text-2xl text-parchment">{metric}</strong>
              <p className="mt-1 text-sm leading-relaxed text-slate">{detail}</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-hairline pt-5 text-sm font-medium">
              <a className="inline-flex items-center gap-1 text-signal hover:underline" href={"https://yeshwanthrajselvaraj.github.io/" + repo + "/"} aria-label={name + " live demo"}>Live demo <ArrowUpRight size={16} /></a>
              <a href={source + "#" + anchor} className="text-parchment hover:underline" aria-label={name + " benchmarks"}>Benchmarks</a>
              <a href={source} className="text-parchment hover:underline" aria-label={name + " source code"}>Source</a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
