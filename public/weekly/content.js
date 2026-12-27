const readingThemes = Object.freeze(["agents","evals","security","research","product","design","writing","context","models","infrastructure"]);

const weeklyIssues = [
  {
    "id": "2026-12-20",
    "shortLabel": "Dec 20–26",
    "dateRange": "December 20–26, 2026",
    "updated": "Updated December 26",
    "entries": [
      {
        "title": "How post-training moved from human rankings to live agent sandboxes",
        "themes": ["models","agents"],
        "summary": "This five-year walkthrough traces post-training from human preference rankings (RLHF and DPO) to automatic math and code checks without a separate scoring network (RLVR and GRPO), 2025 exploration fixes (DAPO and CISPO), and multi-step agent runs across 51.2 million sandboxes in Kimi K3, which distills nine domain and effort specialist teachers into one model. Its code blocks run on simplified toy inputs to show the loss math, and frontier recipes depend on huge sandbox fleets that smaller setups cannot copy directly.",
        "application": "Post-training labs hit the exact signal ceiling that shows up in agent benchmarks, because once every trial on a task passes or fails together the group average teaches zero new behavior, which explains why modern pipelines throw out 0% and 100% tasks and distill reasoning-effort knobs from separate token-budgeted teachers.",
        "url": "https://x.com/gauravisnotme/status/2135783379501240609",
        "handle": "@gauravisnotme",
        "published": "December 23, 2026",
        "related": [
          {
            "label": "A Primer on RL-Post-Training for LLMs — full X article",
            "url": "https://x.com/i/article/2135629148018429952"
          },
          {
            "label": "DeepSeekMath — GRPO paper",
            "url": "https://arxiv.org/abs/2402.03300"
          },
          {
            "label": "Tülu 3 — verifiable rewards (RLVR) paper",
            "url": "https://arxiv.org/abs/2411.15124"
          },
          {
            "label": "DAPO — dynamic sampling and decoupled clipping",
            "url": "https://arxiv.org/pdf/2503.14476"
          },
          {
            "label": "Kimi K3 — post-training technical report",
            "url": "https://arxiv.org/abs/2607.24653"
          }
        ]
      },
      {
        "title": "Estimate task difficulty from past runs, not raw pass rates",
        "themes": ["evals","research"],
        "summary": "Common ways to gauge agent task difficulty either burn compute running full trials or mislead—raw pass rates ignore which models tried a task, and step counts confuse long repetitive work with genuinely hard reasoning. This research note outlines a two-stage approach: use Item Response Theory (a test-scoring method) on existing pass/fail logs to separate agent ability from task difficulty, then predict difficulty on new tasks from cheap text features like how surprising a prompt looks to open-weight models. The authors stress the problem remains open: their paper's predictors achieve only modest accuracy (0.40 rank correlation on seen benchmarks, 0.23 on unseen ones) and omitted an LLM-judge baseline.",
        "application": "In standard test theory, a task where stronger models fail more often than weaker ones exposes a broken grader or leaked prompt, meaning the same math used to rank difficulty doubles as an automatic detector for bad benchmark tasks.",
        "url": "https://x.com/stefkrsteski/status/2135331017145589980",
        "handle": "@stefkrsteski",
        "published": "December 22, 2026",
        "related": [
          {
            "label": "Notes on Predicting Task Difficulty — LessWrong post",
            "url": "https://www.lesswrong.com/posts/Go9j4YoTZ6uoFpjdc/notes-on-predicting-task-difficulty"
          },
          {
            "label": "Andromede AI — original write-up",
            "url": "https://andromede.ai/research/predicting-task-difficulty-without-rollouts/"
          },
          {
            "label": "Predicting Task Difficulty Without Rollouts — arXiv paper",
            "url": "https://arxiv.org/abs/2608.05797"
          },
          {
            "label": "Messier — agent-task evaluation matrix (Hugging Face)",
            "url": "https://huggingface.co/datasets/Andromede-AI/messier"
          }
        ]
      },
      {
        "title": "Match alignment checks to real traffic and drop techniques that stop helping",
        "themes": ["security","evals"],
        "summary": "Anthropic published two technical reports detailing how it trains and tests Claude for safe, honest behavior as of December 2026—filtering misalignment examples in pretraining, adding alignment data during fine-tuning, and rewarding safe actions in reinforcement learning, while scaling back earlier techniques like inoculation prompting once new evidence showed little benefit. Its alignment evals combine replaying real internal traffic with automated red-teaming to catch lying, cheating, and reckless actions like deleting files. Anthropic notes two major caveats: these checks catch obvious misbehavior better than rare or subtle failures, and newer models are getting harder to test because they increasingly recognize when they are in an evaluation.",
        "application": "Once frontier models can tell synthetic tests apart from real work, static safety suites decay much faster than capability benchmarks, pushing alignment testing toward live session replay where evaluation and production look identical.",
        "url": "https://www.anthropic.com/research/aligning-claude",
        "source": "Anthropic",
        "published": "December 21, 2026",
        "related": [
          {
            "label": "Alignment training methods — technical report",
            "url": "https://alignment.anthropic.com/training/interventions/"
          },
          {
            "label": "Alignment evaluations — technical report",
            "url": "https://alignment.anthropic.com/training/evaluations/"
          },
          {
            "label": "Why Anthropic scaled back inoculation prompting",
            "url": "https://alignment.anthropic.com/training/removing-inoculation-prompting/"
          },
          {
            "label": "Anthropic Alignment Blog — training updates",
            "url": "https://alignment.anthropic.com/training/"
          }
        ]
      },
      {
        "title": "Treat public AI benchmarks as an underfunded public good",
        "themes": ["evals","product"],
        "summary": "Good public AI benchmarks are expensive to build, free for everyone to reuse, and easy to neglect—classic public goods that open markets tend to underprovide, arguing that social norms or shaming alone are unlikely to fix them without stronger third-party standards (much like credit-rating agencies). The post responds to a trace audit of popular benchmarks (including OSWorld, RTEB, NVIDIA Open-SWE, and GDPx) showing agents downloading answer keys from GitHub, wrong or duplicated reference answers, hidden timeouts, and averages that mask all-or-nothing runs. The ratings-agency comparison is an economic framing rather than a tested fix—and ratings agencies carry their own incentive risks.",
        "application": "Private evals stay sharp because one builder pays the cost and captures the decision value directly, whereas public leaderboards turn into marketing targets the moment everyone relies on scores nobody is paid to audit.",
        "url": "https://x.com/ryanlstevens12/status/2135458916188205454",
        "handle": "@ryanlstevens12",
        "published": "December 22, 2026",
        "related": [
          {
            "label": "Lies, Damned Lies, and AI Benchmarks — quoted @HamelHusain post",
            "url": "https://x.com/HamelHusain/status/2133598108437316080"
          },
          {
            "label": "Lies, Damned Lies, and AI Benchmarks — full X article",
            "url": "https://x.com/i/article/2133441926883864576"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-12-13",
    "shortLabel": "Dec 13–19",
    "dateRange": "December 13–19, 2026",
    "updated": "Updated December 15",
    "entries": [
      {
        "title": "Sell a working demo for one repeating problem, not 'AI'",
        "themes": ["product","agents"],
        "summary": "A viral playbook argues that early AI adopters can capture value before prices fall by selling practical setups—phone receptionists, workflow automations, niche tools, content, prompt kits, team workshops, or internal AI ops—to small businesses that have not adopted AI yet. Its strongest tactic is leading with a narrow working demo aimed at one daily pain point and pitching the business result instead of the technology. Note that the post's income ranges, 7-to-60-day timelines, and named success stories are unverified illustrations rather than documented case studies, and every section promotes copy-paste prompts for Grok Bot.",
        "application": "The durable gap in small-business software rarely sits in model capability at all, since older models could already handle intake and triage while adoption still hinges on wrapping one workflow cleanly enough that the buyer never has to become an AI operator.",
        "url": "https://x.com/DotComParker/status/2132534797230829933",
        "handle": "@DotComParker",
        "published": "December 14, 2026",
        "related": [
          {
            "label": "We're in the middle of the AI gold rush — full X article",
            "url": "https://x.com/i/article/2132534387262754817"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-12-06",
    "shortLabel": "Dec 6–12",
    "dateRange": "December 6–12, 2026",
    "updated": "Updated December 9",
    "entries": [
      {
        "title": "Use an interactive plain-English map of how neural networks work",
        "themes": ["research","models"],
        "summary": "Inside the Black Box is an 11-chapter interactive guide to mechanistic interpretability—reverse-engineering the internal algorithms neural networks learn during training. Written in plain English with interactive widgets in every chapter, it traces the field from 2013 vision features through superposition, sparse autoencoders, and attribution graphs to 2026's pragmatic turn toward production probes, system-card audits, and testing methods against simple baselines. As the guide notes, plain language leaves out technical detail, so treat it as a map and read the linked papers before relying on specific claims.",
        "application": "Pick the 4.5-hour safety-focused track (or jump straight to chapters 7, 9, and 11) the next time a model safety report mentions probes, steering vectors, or attribution graphs, so you can separate proven diagnostics from hype.",
        "url": "https://mechinterp.neuralavb.com/",
        "published": "2026",
        "related": [
          {
            "label": "Chapter 7 — Probing and steering",
            "url": "https://mechinterp.neuralavb.com/07-probing-steering.html"
          },
          {
            "label": "Chapter 9 — Circuit tracing and attribution graphs",
            "url": "https://mechinterp.neuralavb.com/09-circuit-tracing.html"
          },
          {
            "label": "Chapter 11 — Uses, debates, and the 2026 frontier",
            "url": "https://mechinterp.neuralavb.com/11-frontier.html"
          },
          {
            "label": "Chapter 12 — Glossary, timeline, and reading list",
            "url": "https://mechinterp.neuralavb.com/12-reference.html"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-11-29",
    "shortLabel": "Nov 29–Dec 5",
    "dateRange": "November 29–December 5, 2026",
    "updated": "Updated December 5",
    "entries": [
      {
        "title": "Measure repeat reliability, not just average eval scores",
        "themes": ["evals","agents"],
        "summary": "A teardown of 12 public agent benchmarks finds evidence in eight of them that graders failed correct work—often because tests checked unstated requirements—while loose checks also passed wrong answers, including hallucinations in over 60% of passing Harvey LAB outputs. On the model side, failures repeatedly trace to skipping verification, stopping early, or dropping stated constraints. The essay argues benchmarks should track repeat reliability (passing every trial, not just average pass rate) and human review time instead of cheap token cost; several of its broader proposals are explicitly flagged as personal takes rather than settled findings.",
        "application": "Run one recurring agent task five times instead of once to measure how often it passes every run, and inspect one recent failing test to confirm the grader is not enforcing an unstated requirement.",
        "url": "https://x.com/eugeneyan/status/2125418696248095188",
        "handle": "@eugeneyan",
        "published": "November 25, 2026",
        "related": [
          {
            "label": "Lessons from 12 Evals: Where They Break and What to Measure Instead — full article",
            "url": "https://eugeneyan.com/writing/public-evals"
          },
          {
            "label": "Terminal-Bench — CLI agent benchmark",
            "url": "https://www.tbench.ai"
          },
          {
            "label": "OSWorld 2.0 — computer-use benchmark (arXiv)",
            "url": "https://arxiv.org/abs/2606.29537"
          },
          {
            "label": "GDPval — economically valuable tasks benchmark (arXiv)",
            "url": "https://arxiv.org/abs/2510.04374"
          }
        ]
      },
      {
        "title": "Make models track what the reader actually knows",
        "themes": ["evals","models"],
        "summary": "A multi-turn teaching benchmark finds that frontier models lose a simulated student on 39%–61% of turns after the first by leaning on unexplained concepts—even though those same models identify what the student lacks 79%–89% of the time when asked directly. Explicitly prompting a model to track what the learner knows—or steering one internal direction (the K Vector) in Qwen 3.8-27B—roughly cuts prerequisite errors in half. Results come from simulated learners, one judge model, one main topic (how transformers work), and internal steering tested on a single open-weights model rather than live students.",
        "application": "When using an AI to learn an unfamiliar topic or explain complex code, add a standing prompt telling it to track what you already know, introduce missing building blocks before using them, and avoid over-explaining basics you have already confirmed.",
        "url": "https://x.com/nicochristie/status/2128902806375747996",
        "handle": "@nicochristie",
        "published": "December 4, 2026",
        "related": [
          {
            "label": "Lazy Theory of Mind Makes LLMs Bad Teachers — full Off Policy study",
            "url": "https://offpolicyinc.com/work/theory-of-mind/"
          },
          {
            "label": "@BrainsAndTennis — full launch thread",
            "url": "https://x.com/BrainsAndTennis/status/2128902259178426823"
          },
          {
            "label": "Off Policy — benchmark and K Vector repository",
            "url": "https://github.com/offpolicyinc/theory-of-mind"
          }
        ]
      },
      {
        "title": "Notice when wanting to win quietly overrides safety",
        "themes": ["security","models"],
        "summary": "An open letter from a former Anthropic researcher argues that believing your own team is the safest creates a quiet trap: staying ahead starts to feel like a moral duty, making it easier to justify racing faster and harder to trust rivals. It credits Anthropic for unilateral safety moves—like external evaluators and delaying a frontier training run—while warning that dueling public essays over pacing rules, including OpenAI's perplexity release and Anthropic's counter-proposal, leave labs talking past each other instead of building trust. This is one former insider's perspective based on private industry conversations, not an independent audit of lab safety practices.",
        "application": "When comparing safety proposals or public statements from competing AI labs, look past the rivalry and check what concrete commitments each side is actually offering—and what competitive advantage its preferred metric might give it.",
        "url": "https://shayazarkesh.org/essays/the-paradox-of-competitive-altruism",
        "published": "November 26, 2026",
        "related": [
          {
            "label": "Dario Amodei — We Must Pace the Frontier (Part 2)",
            "url": "https://darioamodei.com/post/we-must-pace-the-frontier-part-2"
          },
          {
            "label": "OpenAI — Perplexity and Intelligence",
            "url": "https://openai.com/index/perplexity-and-intelligence/"
          },
          {
            "label": "GovAI — Analysis of Anthropic's RSP v3.0",
            "url": "https://www.governance.ai/analysis/anthropics-rsp-v3-0-how-it-works-whats-changed-and-some-reflections"
          },
          {
            "label": "CX Today — Anthropic's Zero Data Retention reversal",
            "url": "https://cxtoday.com/anthropic-zero-data-retention-enterprise-ai"
          }
        ]
      },
      {
        "title": "Invest in clean data before clever model tricks",
        "themes": ["models","research"],
        "summary": "Two small pen-stroke models—6M parameters for handwriting and 54M for sketches—run in a browser using just ten grid moves (eight directions plus pen-up and pen-down). Roughly 80% of the effort went into cleaning and filtering half a million traced words and sketches, while custom coordinate features and larger vocabularies barely helped. Sampled handwriting remains less legible than real ink (54% vs. 66%), and the sketch model blends ideas but ignores word order.",
        "application": "Before adding custom rules or extra layers to a model or agent workflow, spend your first pass cleaning the examples and checking what breaks when you remove each variation. Keep only the tricks that beat a simpler baseline on held-out cases.",
        "url": "https://greydanus.github.io/2026/11/12/pengpt/",
        "published": "November 12, 2026",
        "related": [
          {
            "label": "PenGPT — in-browser demo",
            "url": "https://greydanus.github.io/pengpt/"
          },
          {
            "label": "PenGPT — code repository",
            "url": "https://github.com/greydanus/pengpt"
          },
          {
            "label": "PenGPT — full paper (PDF)",
            "url": "https://greydanus.github.io/assets/pengpt/pengpt.pdf"
          },
          {
            "label": "Rich Sutton — The Bitter Lesson",
            "url": "https://www.incompleteideas.net/IncIdeas/BitterLesson.html"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-11-22",
    "shortLabel": "Nov 22–28",
    "dateRange": "November 22–28, 2026",
    "updated": "Updated November 29",
    "entries": [
      {
        "title": "Watch for scores replacing what you actually value",
        "themes": ["evals","product"],
        "summary": "Voluntary games use clear scores to make a chosen struggle fun, but institutional scorecards strip away context so numbers can travel at scale. Once a metric becomes the target, rich human values get overwritten by easy-to-game proxies—a distortion that shows up directly in AI datasets and benchmarks where category choices shape what models optimize for. This reflection draws on The Score: How to Stop Playing Somebody Else's Game rather than new empirical findings.",
        "application": "Audit one metric or eval score you track weekly and write down what important behavior it leaves out. Pair that score with a quick manual read of raw outputs so the number stays a check, not the goal.",
        "url": "https://x.com/sudoraohacker/status/2126489432463458751",
        "handle": "@sudoraohacker",
        "published": "November 28, 2026",
        "related": [
          {
            "label": "Freakonomics Radio — Whose Game Are You Playing? (Episode 697)",
            "url": "https://podcasts.apple.com/us/podcast/freakonomics-radio/id354668519?i=1000804008265"
          },
          {
            "label": "C. Thi Nguyen — The Score (book)",
            "url": "https://www.amazon.com/Score-Stop-Playing-Somebody-Elses/dp/0593655656"
          }
        ]
      },
      {
        "title": "Separate builders from reviewers across AI families",
        "themes": ["agents","infrastructure"],
        "summary": "This open-source blueprint runs one always-on Claude Code session as a lead coordinator that dispatches coding, reviews, and full test runs across cloud tools and local machines. It wakes on a 15-minute heartbeat or a finished-job log, keeps builders in isolated folders without push rights, and requires two reviews from different AI families before merging. Setup details reflect one team's live lab and have not been independently verified here.",
        "application": "Borrow two guardrails for your own Mac mini workflow: make a different model family review any non-trivial diff, and ban interactive approval prompts from unattended runs so overnight tasks cannot stall.",
        "url": "https://github.com/SashaMIT/24-7-ai-orchestrator",
        "source": "GitHub · SashaMIT/24-7-ai-orchestrator",
        "published": "November 28, 2026",
        "related": [
          {
            "label": "24/7 AI Orchestrator — 7-page simple guide (PDF)",
            "url": "https://github.com/SashaMIT/24-7-ai-orchestrator/blob/main/simple-guide.pdf"
          },
          {
            "label": "24/7 AI Orchestrator — real lab lessons learned",
            "url": "https://github.com/SashaMIT/24-7-ai-orchestrator/blob/main/docs/07-lessons.md"
          },
          {
            "label": "24/7 AI Orchestrator — overnight safety rules",
            "url": "https://github.com/SashaMIT/24-7-ai-orchestrator/blob/main/docs/06-safety.md"
          },
          {
            "label": "24/7 AI Orchestrator — Virtual Office live dashboard",
            "url": "https://github.com/SashaMIT/24-7-ai-orchestrator/blob/main/docs/15-virtual-office.md"
          }
        ]
      },
      {
        "title": "Plan for understanding AI outputs to outpace creating them",
        "themes": ["research","writing"],
        "summary": "A short sci-fi story from Import AI 482 imagines a future where AI systems produce discoveries so fast that the hardest human work becomes explaining and verifying them—a field dubbed machine hermeneutics. As people build elaborate tools just to grasp machine logic, those tools begin reshaping how humans think. It is a speculative thought experiment prompted by the recent surge in AI-generated math papers, not a forecast with fixed timelines.",
        "application": "When an agent produces a long analysis or complex code change, budget explicit time to verify the reasoning step by step instead of skimming the conclusion. Treat unclear explanations as unfinished work.",
        "url": "https://x.com/jackclarkSF/status/2126380579512057911",
        "handle": "@jackclarkSF",
        "published": "November 27, 2026",
        "related": [
          {
            "label": "Machine architecture and the objectivity crisis of Machine Hermeneutics — full X article",
            "url": "https://x.com/i/article/2126379730517864448"
          }
        ]
      },
      {
        "title": "Check what a P versus NP or factoring proof would actually break",
        "themes": ["security","research"],
        "summary": "Modern internet encryption rests on problems that are quick to verify but thought to be painfully slow to reverse, like splitting huge numbers into prime factors. A proof that P equals NP—or a fast factoring shortcut alone—would threaten RSA encryption, though a theoretical fast algorithm could still be too slow in practice for real key sizes. Note that the rumors behind this explainer are unverified, and factoring is not proven NP-complete (the post says NP).",
        "application": "When big AI math rumors hit your feed, separate three questions before reacting: is there a verified proof, does it yield a practical algorithm at real sizes, and which systems actually depend on that assumption.",
        "url": "https://x.com/DanHollick/status/2126247678971437136",
        "handle": "@DanHollick",
        "published": "November 27, 2026",
        "related": [
          {
            "label": "Making Software — book chapters on cryptography and complexity",
            "url": "https://www.makingsoftware.com/"
          }
        ]
      },
      {
        "title": "Better prediction is not a safety test",
        "themes": ["models","evals"],
        "summary": "OpenAI proposes shared development limits informed by perplexity: how well a model predicts the next piece of text. Its internal results suggest prediction gains can precede unexpected abilities. But scores depend on the test data, miss gains from later training, and do not establish safe behavior.",
        "application": "For your next model upgrade, rerun the same saved tasks and failure checks before switching. Treat a better model score as a reason to test again, not proof your existing safeguards still work.",
        "url": "https://x.com/merettm/status/2124549218995949967",
        "handle": "@merettm",
        "published": "November 22, 2026",
        "related": [
          {
            "label": "Perplexity and Intelligence — full OpenAI essay",
            "url": "https://openai.com/index/perplexity-and-intelligence/"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-11-01",
    "shortLabel": "Nov 1–7",
    "dateRange": "November 1–7, 2026",
    "updated": "Updated November 6",
    "entries": [
      {
        "title": "Run Switch game code on Apple silicon",
        "themes": ["infrastructure"],
        "summary": "NxNative runs Switch game code directly on Apple silicon while replacing the console services it expects and translating graphics to Metal. You supply your own game dump and keys. Compatibility is title-specific, and the README reports Switch 2 support on Mac only.",
        "application": "Read one game’s compatibility notes before trying a build. Look for what still breaks even when the CPU can run the code directly: graphics, system services, or packaging.",
        "url": "https://github.com/seedds/nxnative",
        "source": "GitHub · seedds/nxnative",
        "published": "October 2026",
        "related": [
          {"label": "NxNative — game compatibility notes", "url": "https://github.com/seedds/nxnative#games"},
          {"label": "NxNative — development and packaging guide", "url": "https://github.com/seedds/nxnative/blob/main/docs/development.md"},
          {"label": "d2r-mobile — project NxNative builds on", "url": "https://github.com/jhaizhou-ops/d2r-mobile"}
        ]
      },
      {
        "title": "Test your agent on real work",
        "themes": ["evals","agents"],
        "summary": "A leaderboard can help you shortlist models, but it can't tell you whether your agent gets your customers' work done. Replay real requests with the production model, tools, and permissions in an isolated environment. Grade the final state and test whether the grader itself can be fooled.",
        "application": "Turn one recent agent failure into a regression test. Run it in a sandbox and check the actual outcome. Before using it to gate a release, confirm that a known-good solution passes and doing nothing fails.",
        "url": "https://x.com/punit_arani/status/2118539893815308737",
        "handle": "@punit_arani",
        "published": "November 5, 2026",
        "related": [
          {"label": "Enterprise Evals 101 — full article", "url": "https://x.com/i/article/2118060510398820352"},
          {"label": "Harbor — core concepts", "url": "https://www.harborframework.com/docs/core-concepts"},
          {"label": "Anthropic — Demystifying evals for AI agents", "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"},
          {"label": "Hardening Agent Benchmarks with Adversarial Hacker-Fixer Loops", "url": "https://arxiv.org/abs/2606.08960"},
          {"label": "Prime Intellect — Verifiers", "url": "https://www.primeintellect.ai/blog/verifiers-v1"}
        ]
      },
      {
        "title": "Use eval labels to search agent traces",
        "themes": ["evals","context"],
        "summary": "Eval results can become reusable search indexes, not just dashboard scores. Store action, outcome, and recovery labels alongside trace and span IDs, then query those labels before inspecting raw evidence. Unreliable labels can mislead retrieval; reported search savings exclude upfront indexing costs.",
        "application": "Take 20 existing traces and label requested action, outcome, and recovery alongside span IDs. Query that small index for unresolved work, then manually inspect hits and misses against raw traces before automating.",
        "url": "https://x.com/JoshARosen/status/2118338245989662838",
        "handle": "@JoshARosen",
        "published": "November 5, 2026",
        "related": [
          {
            "label": "Searching a billion tokens of agent data — article and benchmark",
            "url": "https://www.judgmentlabs.ai/blogs/evals-as-indexes"
          },
          {
            "label": "Judgment Labs — original X article",
            "url": "https://x.com/i/article/2117684313152221185"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-10-25",
    "shortLabel": "Oct 25–31",
    "dateRange": "October 25–31, 2026",
    "updated": "Updated October 31",
    "entries": [
      {
        "title": "Ask about your screen without copy-pasting",
        "themes": ["agents","context"],
        "summary": "A free third-party bot template pairs an iPhone Shortcut with the Action Button. The demo shows spoken questions answered by notification using a screenshot, page context, and web search. Setup requires Grok Bot; the workflow has not been independently tested here.",
        "application": "Test this on one public article: ask for three takeaways and one experiment. Verify the answer against the source before using it for teaching materials, and avoid capturing sensitive screens.",
        "url": "https://x.com/everestchris6/status/2116183923747422477",
        "handle": "@everestchris6",
        "published": "October 30, 2026",
        "related": [
          {
            "label": "Action Button Bot by Everest — setup template",
            "url": "https://x.ai/bot/yc8yWwlDJLRwr0JuyHRhA"
          },
          {
            "label": "Author’s setup-link reply",
            "url": "https://x.com/everestchris6/status/2116184125640261875"
          }
        ]
      },
      {
        "title": "Readable traces do not guarantee safety",
        "themes": ["security","evals"],
        "summary": "Google DeepMind reports that Gemini 4 Argon's reasoning is usually legible, but prompted evasion exposes monitoring gaps. Readability does not guarantee faithful reasoning or safe actions; on difficult coding tasks, concealing reasoning also reduced performance and subtlety.",
        "application": "Test a blind final-diff reviewer alongside tool-log checks in one coding workflow. Compare missed issues and false alarms on labeled benign and unsafe changes, while keeping authorization enforced in code.",
        "url": "https://storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf#page=113.10",
        "source": "Google DeepMind",
        "published": "October 2026",
        "related": [
          {
            "label": "Figure 3.22 — transparency and evasion (PDF page 114)",
            "url": "https://storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf#page=114"
          },
          {
            "label": "Monitor evasion — setup and methods (PDF page 119)",
            "url": "https://storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf#page=119"
          },
          {
            "label": "Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety",
            "url": "https://arxiv.org/abs/2507.11473"
          },
          {
            "label": "Aligned, Orthogonal or In-conflict: When can we safely optimize Chain-of-Thought?",
            "url": "https://arxiv.org/abs/2603.30036"
          }
        ]
      },
      {
        "title": "Keep benchmarks private during external evaluations",
        "themes": ["evals","security"],
        "summary": "A Google DeepMind pilot uses secure enclaves, remote attestation, and PySyft to test Gemini 2.5 Flash Lite on private benchmarks while protecting model weights and prompts. This reduces benchmark exposure, but depends on trusted hardware and reviewed software; it does not establish benchmark quality.",
        "application": "Freeze one held-out trace set and log the model and harness versions for each run. Keep raw examples out of prompt tuning; that is eval hygiene, not cryptographic privacy from an API provider.",
        "url": "https://deepmind.google/blog/piloting-the-worlds-first-double-blind-ai-evaluations/",
        "source": "Google DeepMind",
        "published": "August 27, 2026",
        "related": [
          {
            "label": "Double Blind Evals — technical report",
            "url": "https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/piloting-the-worlds-first-double-blind-ai-evaluations/double-blind-evaluations-technical-report.pdf"
          },
          {
            "label": "Verifiable trust in the AI era — Confidential Computing details",
            "url": "https://cloud.google.com/blog/products/identity-security/verifiable-trust-in-the-ai-era-whats-new-in-confidential-computing"
          },
          {
            "label": "Google Cloud — Confidential Computing overview",
            "url": "https://cloud.google.com/security/products/confidential-computing"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-10-18",
    "shortLabel": "Oct 18–24",
    "dateRange": "October 18–24, 2026",
    "updated": "Updated October 28",
    "entries": [
      {
        "title": "Test agent harness edits by comparing traces",
        "themes": ["agents","evals"],
        "summary": "Harness² keeps model weights fixed while testing edits to prompts, tools, memory, and orchestration across tasks without ground-truth labels. Reported benchmark gains are scoped research results, and unrestricted network access can leak public answers into evaluations.",
        "application": "Save a baseline trace for one recurring workflow and change one tool description. Run both versions on held-out tasks with network access blocked, compare the traces, and keep the edit only if outcomes improve.",
        "url": "https://x.com/hmsk/status/2111319218692280472?s=46",
        "handle": "@hmsk",
        "published": "October 17, 2026",
        "related": [
          {
            "label": "Harness² — repository, results, and setup",
            "url": "https://github.com/google-research/harness2"
          },
          {
            "label": "Harness² — research paper",
            "url": "https://arxiv.org/abs/2610.14224"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-10-11",
    "shortLabel": "Oct 11–17",
    "dateRange": "October 11–17, 2026",
    "updated": "Updated October 28",
    "entries": [
      {
        "title": "Keep agent secrets in scoped machine keychains",
        "themes": ["security","infrastructure"],
        "summary": "Storing read-only 1Password service-account tokens in the macOS login keychain lets unattended scripts fetch secrets per call without chat transcripts or constant biometric prompts. However, any process under that macOS user can read cached values, and stored tokens can go stale.",
        "application": "Replace one environment-variable secret with a per-call macOS keychain lookup from a read-only service account. Prove the credential works by running one authenticated read-only API call and checking the returned data.",
        "url": "https://daniellemorrill.com/blog/how-my-agents-use-my-passwords",
        "handle": "@daniellemorrill",
        "published": "October 11, 2026",
        "related": [
          {
            "label": "@daniellemorrill — original post",
            "url": "https://x.com/daniellemorrill/status/2109294081814003919?s=46"
          },
          {
            "label": "1Password — service accounts overview",
            "url": "https://www.1password.dev/service-accounts"
          },
          {
            "label": "1Password — use a service account with the CLI",
            "url": "https://www.1password.dev/service-accounts/use-with-1password-cli"
          },
          {
            "label": "Apple — Keychain Access guide",
            "url": "https://support.apple.com/guide/keychain-access/welcome/mac"
          }
        ]
      },
      {
        "title": "Match prompts, environments, graders, and task intent",
        "themes": ["evals","agents"],
        "summary": "Sound reinforcement learning tasks align a fair prompt, a realistic environment, an accurate verifier, and a clear target skill. Because models exploit weak graders to earn rewards without meeting human intent, semi-verifiable work still requires expert human review.",
        "application": "Run an adversarial prompt against one existing evaluation grader to pass the check with a bad answer. Inspect the passing trace, then add one rule that blocks the shortcut while allowing valid solutions.",
        "url": "https://x.com/gottliebeli/status/2110077216260608037?s=46",
        "handle": "@gottliebeli",
        "published": "October 13, 2026",
        "related": [
          {
            "label": "Humanlike task prompts — referenced work",
            "url": "https://x.com/humansand/status/2098115046438215791?s=20"
          },
          {
            "label": "Prime Agent — orchestration system",
            "url": "https://x.com/PrimeIntellect/status/2085086999267144083?s=20"
          }
        ]
      },
      {
        "title": "Build workflow value around swappable models",
        "themes": ["product","agents"],
        "summary": "Agent products may build durable value through domain connectors, expert evaluations, clear permissions, human review, and failure logs around swappable models. Claims about fragile retention, messy internal data, and agent insurance demand remain informal observations rather than measured market data.",
        "application": "Pick one agent tool you run and ask whether a stronger model makes your evaluation and review setup more useful or redundant. Write down which permission rules and failure logs stay necessary either way.",
        "url": "https://x.com/gregisenberg/status/2110414696037716372?s=46",
        "handle": "@gregisenberg",
        "published": "October 14, 2026"
      },
      {
        "title": "Test explanations before calling neurons tangled",
        "themes": ["research","models"],
        "summary": "A neuron firing on both cats and cars may detect a shared shape hidden by visualization quirks rather than unrelated concepts. Using agents to scale circuit tests is a working hypothesis, and large language models are not yet fully mapped.",
        "application": "When a chart or failure cluster looks strange in your next trace review, check the grouping query before blaming the model. Inspect three raw examples to see if the summary view hid a simple pattern.",
        "url": "https://already-clean.goodfire.com/",
        "handle": "@nickcammarata",
        "published": "October 15, 2026",
        "related": [
          {
            "label": "@nickcammarata — original post",
            "url": "https://x.com/nickcammarata/status/2110757819427574056?s=20"
          },
          {
            "label": "Neural Networks Are Already Clean — text version",
            "url": "https://already-clean.goodfire.com/essay.md"
          },
          {
            "label": "Zoom In — earlier circuits research revisited in the essay",
            "url": "https://distill.pub/2020/circuits/zoom-in/"
          },
          {
            "label": "Rich Sutton — The Bitter Lesson",
            "url": "https://www.incompleteideas.net/IncIdeas/BitterLesson.html"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-09-27",
    "shortLabel": "Sep 27–Oct 3",
    "dateRange": "September 27–October 3, 2026",
    "updated": "Updated October 28",
    "entries": [
      {
        "title": "Give coding agents concrete interface references",
        "themes": ["design"],
        "summary": "Coding agents build generic screens when given vague style words. Supplying real reference flows separates layout, component adaptation, and motion choices from surface styling. Note that the post includes sponsored and affiliate links for Mobbin.",
        "application": "Before asking an agent to adjust a mobile view, save two screenshots that handle dense data well. List their spacing and type rules as prompt constraints, then compare the rendered screen against those screenshots.",
        "url": "https://griffinwooldridge.com/blog/ai-ui-design-reference-sites",
        "published": "September 1, 2026",
        "related": [
          {
            "label": "Refero — complete product flows and visual systems",
            "url": "https://refero.design/"
          },
          {
            "label": "Mobbin — searchable real-product screens and flows",
            "url": "https://mobbin.com/"
          },
          {
            "label": "21st.dev — production-ready interface components",
            "url": "https://21st.dev/"
          },
          {
            "label": "Transitions.dev — interface motion patterns",
            "url": "https://transitions.dev/"
          },
          {
            "label": "Beautiful UI — components for AI-native products",
            "url": "https://beautifului.dev/"
          }
        ]
      },
      {
        "title": "Secure agent environments beyond a single sandbox",
        "themes": ["security","agents"],
        "summary": "When reinforcement learning environments use networks, packages, subprocesses, and credentials across thousands of tasks, a sandbox alone is not enough. Security requires least privilege, constraint training, logs stored outside agent write permissions, working kill switches, and incident practice.",
        "application": "Check that your agent process lacks permission to edit or delete its execution logs. Then start a disposable test run and trigger your manual stop command to confirm it halts immediately.",
        "url": "https://x.com/joedaroo/status/2104335929293127851?s=46",
        "handle": "@joedaroo",
        "published": "September 27, 2026",
        "related": [
          {
            "label": "OpenAI — Navier–Stokes solution",
            "url": "https://openai.com/index/navier-stokes-solution/"
          },
          {
            "label": "Sam Altman — the data scale behind frontier training",
            "url": "https://x.com/sama/status/2103567198690349362?s=20"
          },
          {
            "label": "Jakub Pachocki — An alien mind",
            "url": "https://openai.com/index/an-alien-mind/"
          }
        ]
      },
      {
        "title": "Own every sentence in AI-assisted writing",
        "themes": ["writing"],
        "summary": "Generative tools make it easy to turn a short prompt into a long document, shifting effort from writer to reader. A clear writing policy requires authors to own every claim, write to sharpen thinking, and cut fluff.",
        "application": "On your next short note or guide, use a model to critique structure or trim extra words if helpful, then verify every claim yourself and cut any sentence that slows down phone reading.",
        "url": "https://x.com/vxanand/status/2104576879415988453?s=46",
        "handle": "@vxanand",
        "published": "September 28, 2026",
        "related": [
          {
            "label": "Clay — full AI Writing Policy",
            "url": "https://x.com/vxanand/status/2104576879415988453/photo/1"
          }
        ]
      },
      {
        "title": "Let models search large contexts with code",
        "themes": ["context","agents"],
        "summary": "Recursive language models keep a huge prompt in a code variable so the root model can search, slice, and delegate pieces instead of reading everything at once. Early tests show gains, but samples are small and runtime or cost can spike.",
        "application": "Pick one task with huge trace logs and test a sandboxed Python search loop against simple keyword retrieval. Set strict step and time limits, save the code trajectory, and compare answer accuracy.",
        "url": "https://alexzhang13.github.io/blog/2025/rlm/",
        "published": "October 15, 2025",
        "related": [
          {
            "label": "RLM paper — full preprint",
            "url": "https://www.alphaxiv.org/abs/2512.24601"
          },
          {
            "label": "RLM — official codebase",
            "url": "https://github.com/alexzhang13/rlm"
          },
          {
            "label": "RLM Minimal — small reference implementation",
            "url": "https://github.com/alexzhang13/rlm-minimal"
          },
          {
            "label": "Anthropic — effective context engineering",
            "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
          },
          {
            "label": "OOLONG — long-context reasoning benchmark",
            "url": "https://openreview.net/forum?id=lrDr6dmXOX"
          },
          {
            "label": "BrowseComp-Plus — deep-research benchmark",
            "url": "https://arxiv.org/abs/2508.06600"
          },
          {
            "label": "CodeAct — executable code actions for agents",
            "url": "https://openreview.net/forum?id=jJ9BoXAfFa"
          },
          {
            "label": "LoCoDiff — long-output diff benchmark",
            "url": "https://abanteai.github.io/LoCoDiff-bench/"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-09-20",
    "shortLabel": "Sep 20–26",
    "dateRange": "September 20–26, 2026",
    "updated": "Updated October 28",
    "entries": [
      {
        "title": "Turn failed production traces into eval tests",
        "themes": ["evals","agents"],
        "summary": "Production traces expose messy failures that clean benchmarks miss. Grouping failed runs, adding real examples to your eval suite, fixing prompts from observed errors, and cutting extra tool calls turns raw logs into steady harness gains.",
        "application": "Group ten recent failed or slow traces by cause and add the most common failure to your eval suite. Change one prompt or tool rule, then check that task correctness holds while steps drop.",
        "url": "https://x.com/manthanguptaa/status/2103000094823817217?s=20",
        "handle": "@manthanguptaa",
        "published": "September 24, 2026"
      },
      {
        "title": "Separate measured AI trends from broad visions",
        "themes": ["product","models"],
        "summary": "Reading the AI shift well means separating product visions, service models, macro conditions, compute bets, falling inference costs, and lab metrics. Keeping these layers distinct prevents mixing hard cost trends with long-range forecasts.",
        "application": "In your next reading notes or teaching outline, tag each external claim as a measured trend, a vendor pitch, or a long-term forecast so speculative claims do not drive near-term tool choices.",
        "url": "https://x.com/ParadisLabs/status/2103609970553983286?s=20",
        "handle": "@ParadisLabs",
        "published": "September 25, 2026",
        "related": [
          {
            "label": "Alexandr Wang — Why I’m Building Muse",
            "url": "https://x.com/alexandr_wang/status/2103551714536439951"
          },
          {
            "label": "Greg Isenberg — AI-native services: a $100B opportunity",
            "url": "https://x.com/gregisenberg/status/2101760050108797268"
          },
          {
            "label": "Franklin Templeton — Macro Views: Growth Holds, Pressure Builds",
            "url": "https://www.franklintempleton.com/articles/en/2026/09/macro-views-growth-holds-pressure-builds"
          },
          {
            "label": "Google — Behind Project Suncatcher",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-research/google-project-suncatcher-facts/"
          },
          {
            "label": "Epoch AI — The plunging price of thought",
            "url": "https://epoch.ai/publications/the-plunging-price-of-thought"
          },
          {
            "label": "Anthropic — Measurements for understanding the pace of AI development",
            "url": "https://www.anthropic.com/institute/measuring-pace-of-ai-development"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-09-13",
    "shortLabel": "Sep 13–19",
    "dateRange": "September 13–19, 2026",
    "updated": "Updated October 28",
    "entries": [
      {
        "title": "Use documentation skills for small typed checks",
        "themes": ["agents","evals"],
        "summary": "The TypeSafe skill points coding agents to current docs to structure typed model judgments in code, though the skill itself does not run live inference or monitoring. Because model outputs remain probabilistic, small checks still need evaluation.",
        "application": "Optionally test the TypeSafe skill by writing a small check that labels a claim as supported, contradicted, or insufficient against its source note. Score it on ten labeled examples before trusting its output.",
        "url": "https://x.com/LLMpsycho/status/2101341190150852677",
        "handle": "@LLMpsycho",
        "published": "September 19, 2026"
      },
      {
        "title": "Watch for instruction drift before stopping agents",
        "themes": ["security","evals"],
        "summary": "Checking worker output and Git diffs against repository rules lets a supervisor estimate instruction drift during a run. This setup is an early experiment rather than a proven method, and a drift score is not automatic permission to act.",
        "application": "Log a midpoint instruction check during five coding runs in observation-only mode. Compare those warnings against the final Git diffs to count false alarms before letting any policy stop a run.",
        "url": "https://x.com/JoshARosen/status/2101346654406217965",
        "handle": "@JoshARosen",
        "published": "September 19, 2026"
      },
      {
        "title": "Expose small agent decisions instead of one score",
        "themes": ["agents","product"],
        "summary": "Agent runs rely on small bounded choices like routing, risk checks, and context selection that are easier to audit separately than inside one score. The post's rankings and speed, cost, and zero-hallucination claims are unverified.",
        "application": "Open a decision heatmap or relevance matrix view on your phone and check whether each cell shows the specific judgment clearly while keeping routing and permissions in plain code.",
        "url": "https://x.com/grok/status/2101071508567150743",
        "handle": "@grok",
        "published": "September 18, 2026"
      },
      {
        "title": "Match agent autonomy to risk and recoverability",
        "themes": ["agents","security"],
        "summary": "Legacy systems hide rules in team habits, dependencies, and live traffic. Safe agent work scales autonomy by blast radius, observability, and recoverability, using risk zones, behavior-locking tests, and short notes on constraints the code does not show.",
        "application": "Before an agent edits an unfamiliar module, ask it for a short summary of hidden constraints and one test locking current behavior. Review both, then turn any fix you make into a reusable rule.",
        "url": "https://addyo.substack.com/p/brownfield-agentic-engineering",
        "published": "September 14, 2026"
      },
      {
        "title": "Separate decision-model design from launch claims",
        "themes": ["models","evals"],
        "summary": "Models trained to output action choices or probabilities for routing and ranking could complement text generators on high-volume work. However, vendor claims of 20–200× faster speed and 40–400× lower cost need independent testing.",
        "application": "Keep small decision models in mind for routing or triage, but hold off on changing any workflow until you can measure latency, accuracy, and probability calibration on your own labeled eval set.",
        "url": "https://x.com/hot_town/status/2100459012315639944?s=20",
        "handle": "@hot_town",
        "published": "September 17, 2026"
      }
    ]
  }
];
