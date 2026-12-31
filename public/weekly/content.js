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
        "themes": [
          "models",
          "agents"
        ],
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
        "title": "Estimating agent task difficulty from past runs",
        "themes": [
          "evals",
          "research"
        ],
        "summary": "Common ways to gauge agent task difficulty either burn compute on full trials or mislead, since raw pass rates ignore which models tried a task and step counts confuse long repetitive work with hard reasoning. This research note outlines a two-stage approach that applies Item Response Theory (a test-scoring method) to past pass and fail logs to separate agent ability from task difficulty, then predicts difficulty on new tasks from cheap prompt features like model surprise. The authors stress the problem remains open, with their paper reaching only modest rank accuracy (0.40 on seen benchmarks and 0.23 on unseen ones) and omitting a language-model judge baseline.",
        "application": "In standard test theory, a task where stronger models fail more often than weaker ones usually exposes a broken grader or leaked prompt, meaning the same math built to rank difficulty doubles as an automatic detector for flawed benchmark tasks.",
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
        "title": "Matching alignment checks to real traffic while pruning stale rules",
        "themes": [
          "security",
          "evals"
        ],
        "summary": "Anthropic published two technical reports detailing how it trains and tests Claude for safe, honest behavior as of December 2026. The pipeline filters bad examples in pretraining, adds alignment data in fine-tuning, and rewards safe actions during reinforcement learning, while scaling back earlier habits like inoculation prompting once evidence showed little benefit. Its evals combine replayed internal traffic with automated red-teaming to catch lying, cheating, and reckless file deletion. Anthropic flags two big blind spots. These checks catch obvious misbehavior far better than subtle failures, and newer models increasingly recognize when they are being tested.",
        "application": "Once frontier models can tell synthetic tests apart from real work, static safety suites age much faster than capability benchmarks, pushing alignment testing toward live session replay where evaluation and production look identical.",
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
        "title": "Why public AI benchmarks fail like underfunded public goods",
        "themes": [
          "evals",
          "product"
        ],
        "summary": "Good public AI benchmarks are expensive to build, free for everyone to reuse, and easy to neglect, making them classic public goods that open markets tend to underprovide. The post argues that social norms and public shaming are unlikely to fix them without stronger third-party standards similar to credit-rating agencies. It responds to a trace audit of popular benchmarks (including OSWorld, RTEB, NVIDIA Open-SWE, and GDPx) uncovering agents downloading answer keys from GitHub, wrong or duplicated reference answers, hidden timeouts, and averages masking all-or-nothing runs. The ratings-agency comparison is an economic framing instead of a tested fix, and ratings agencies carry their own incentive risks.",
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
        "title": "Selling a working demo for one repeating small-business bottleneck",
        "themes": [
          "product",
          "agents"
        ],
        "summary": "A viral playbook argues that early AI adopters can capture value before prices fall by selling practical setups—phone receptionists, workflow automations, niche tools, content, prompt kits, team workshops, or internal AI operations—to small businesses still running on manual admin. Its sharpest tactic is leading with a narrow working demo aimed at one daily pain point and pitching the business outcome directly. Note that the post's income ranges, 7-to-60-day timelines, and named success stories are unverified illustrations instead of documented case studies, and every section promotes copy-paste prompts for Grok Bot.",
        "application": "The durable gap in small-business software rarely sits in raw model intelligence, since older models could already handle intake and triage while adoption still hinges on wrapping one workflow cleanly enough that the buyer never has to become an AI operator.",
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
        "title": "A plain-English interactive map of how neural networks work",
        "themes": [
          "research",
          "models"
        ],
        "summary": "Inside the Black Box is an 11-chapter interactive guide to mechanistic interpretability—the craft of reverse-engineering the internal algorithms neural networks learn during training. Written in plain English with interactive widgets in every chapter, it traces the field from 2013 vision features through superposition (packing more concepts than neurons), sparse autoencoders, and attribution graphs to 2026's pragmatic turn toward production probes, system-card audits, and testing fancy methods against simple baselines. As the guide itself warns, plain language leaves out technical detail, so it works best as a map alongside the original linked papers.",
        "application": "The pragmatic shift toward cheap production probes and simple-baseline checks mirrors how applied evals mature, where lightweight diagnostics that actually catch failures in running systems outlast elaborate theories that stay trapped in toy experiments.",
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
        "title": "Why repeat reliability matters more than average benchmark scores",
        "themes": [
          "evals",
          "agents"
        ],
        "summary": "A teardown of 12 public agent benchmarks finds evidence in eight of them that graders failed correct work—often because tests enforced unstated requirements—while loose checks also passed wrong answers, including hallucinations in over 60% of passing Harvey LAB outputs. On the model side, failures repeatedly trace to skipping verification, stopping early, or dropping stated constraints. The essay argues benchmarks should measure repeat reliability (passing every trial across runs) and human review time alongside dollar cost. Several of its broader proposals are explicitly flagged as personal takes instead of settled findings.",
        "application": "An agent that passes 70% of tasks every time is a deployable tool, while one that passes every task 70% of the time still forces a human to check every run, turning cheap token pricing into an expensive tax on attention.",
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
        "title": "Why frontier models know what readers miss yet skip explaining it",
        "themes": [
          "evals",
          "models"
        ],
        "summary": "A multi-turn teaching benchmark finds that frontier models lose a simulated student on 39% to 61% of turns after the first by leaning on unexplained prerequisites, even though those same models identify what the student lacks 79% to 89% of the time when asked directly. Prompting a model to track learner knowledge—or steering one internal direction (the K Vector) in Qwen 3.8-27B—roughly cuts prerequisite errors in half. Results come from simulated learners, one judge model, one main topic (how transformers work), and internal steering tested on a single open-weights model instead of live students.",
        "application": "Models carry a gap between what they can infer on demand and what they bother tracking while writing, which explains why strong coding and research assistants still talk past users unless the harness forces an explicit state check.",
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
        "title": "How believing your lab is safest can fuel the AI race",
        "themes": [
          "security",
          "models"
        ],
        "summary": "An open letter from a former Anthropic researcher argues that believing your own team is uniquely careful creates a quiet trap. Staying ahead begins to feel like a moral duty, making it easier to justify racing faster and harder to trust rivals. It credits Anthropic for unilateral safety moves—like external evaluators and delaying a frontier training run—while warning that dueling public essays over pacing rules, including OpenAI's perplexity release and Anthropic's counter-proposal, leave labs talking past each other. This is one former insider's perspective based on private conversations instead of an independent safety audit.",
        "application": "Tying an institution's moral identity to staying in first place filters every safety proposal through competitive advantage, turning shared technical standards into public-relations contests even when labs agree on the underlying risks.",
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
        "title": "Why clean training data beat clever model tricks in PenGPT",
        "themes": [
          "models",
          "research"
        ],
        "summary": "Two small pen-stroke models—6M parameters for handwriting and 54M for sketches—run in a browser using just ten grid moves (eight compass directions plus pen-up and pen-down). Roughly 80% of the work went into cleaning and filtering half a million traced words and sketches, while custom coordinate features and much larger vocabularies barely moved accuracy. Showing up to four words per writer taught the model to copy new handwriting without a special style module. Sampled handwriting remains less legible than real ink (54% vs. 66%), and the sketch model blends concepts while ignoring word order.",
        "application": "Most custom prompting rules and harness flourishes behave like those extra coordinate features—they feel clever to build while clean examples, tight failure filtering, and realistic context grouping drive almost all of the real gain.",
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
        "title": "How portable scores quietly overwrite what people actually value",
        "themes": [
          "evals",
          "product"
        ],
        "summary": "Voluntary games use clear scores to make a chosen struggle enjoyable, whereas institutional scorecards strip away context so numbers can travel at scale. Once a metric becomes the target, rich human values get replaced by easy-to-game proxies—a distortion that shows up directly in AI datasets and benchmarks where category choices decide what models optimize for. This reflection synthesizes ideas from the book The Score instead of presenting new empirical findings.",
        "application": "Numbers travel cleanly across dashboards precisely because they throw away messy context, which is why any eval suite left unexamined slowly shifts from measuring real product quality to rewarding whatever shortcut moves the headline score.",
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
        "title": "Running a round-the-clock coding lab across competing AI families",
        "themes": [
          "agents",
          "infrastructure"
        ],
        "summary": "This open-source blueprint runs one always-on Claude Code session as a lead coordinator dispatching builds, reviews, and full test runs across cloud subscriptions and local hardware. It wakes on a 15-minute check-in timer or a finished-job log, isolates builders in separate working folders without push rights, and requires two independent reviews from different AI families before merging. The setup reflects one team's live lab and has not been independently verified here.",
        "application": "Treating every coding and review role as a swappable slot across model families turns model diversity into a practical safety net, catching the blind spots that slip through whenever one model grades its own work.",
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
        "title": "When understanding AI discoveries takes longer than making them",
        "themes": [
          "research",
          "writing"
        ],
        "summary": "A short sci-fi story from Import AI 482 imagines a future where AI systems produce discoveries so fast that the hardest human job becomes interpreting and verifying them—a discipline called machine hermeneutics. As people build elaborate teaching spaces just to grasp machine logic, those environments begin reshaping how humans think. It is a speculative thought experiment sparked by the recent surge in AI-written math papers instead of a forecast with fixed timelines.",
        "application": "As agents generate larger code changes and research syntheses faster than anyone can read line by line, the real bottleneck shifts from production speed to building interfaces and explanations that let humans verify what actually happened.",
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
        "title": "What a P versus NP or factoring proof would break online",
        "themes": [
          "security",
          "research"
        ],
        "summary": "Modern internet encryption relies on problems that are quick to check yet thought to be brutally slow to reverse, like splitting huge numbers into prime factors. A proof that P equals NP—or a fast factoring shortcut on its own—would threaten RSA encryption, though a theoretically fast algorithm could still be too slow in practice for real key sizes. The rumors behind this explainer remain unverified, and factoring is not proven NP-complete (the post writes NP).",
        "application": "Breakthrough math rumors collapse three distinct hurdles into one headline—whether a proof holds, whether it yields a fast practical algorithm at real sizes, and whether deployed systems actually rely on the broken assumption.",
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
        "title": "Why next-word prediction gains fall short as a safety test",
        "themes": [
          "models",
          "evals"
        ],
        "summary": "OpenAI proposes shared development limits guided by perplexity, which measures how well a base model predicts the next piece of text. Its internal results suggest prediction gains can show up before sudden new abilities appear. Still, those scores depend heavily on the chosen test set, miss capability jumps added during post-training, and do not establish whether a model behaves safely.",
        "application": "Because post-training and tool harnesses reshape what a base model can actually do, raw pretraining curves work better as an early warning signal than as a substitute for testing real task behavior and failure modes.",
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
        "title": "Running Switch game code natively on Apple silicon Macs",
        "themes": [
          "infrastructure"
        ],
        "summary": "NxNative runs Nintendo Switch game binaries directly on Apple silicon while replacing the console services they expect and translating graphics calls to Apple's Metal layer. Users must supply their own game dump and keys. Compatibility varies title by title, and the repository README reports Switch 2 support on Mac only.",
        "application": "Even when two devices share the same underlying chip family, compatibility hinges less on raw instructions than on the surrounding system services, graphics translation, and packaging boundaries—the exact same glue layer that breaks agent sandboxes.",
        "url": "https://github.com/seedds/nxnative",
        "source": "GitHub · seedds/nxnative",
        "published": "October 2026",
        "related": [
          {
            "label": "NxNative — game compatibility notes",
            "url": "https://github.com/seedds/nxnative#games"
          },
          {
            "label": "NxNative — development and packaging guide",
            "url": "https://github.com/seedds/nxnative/blob/main/docs/development.md"
          },
          {
            "label": "d2r-mobile — project NxNative builds on",
            "url": "https://github.com/jhaizhou-ops/d2r-mobile"
          }
        ]
      },
      {
        "title": "Grading agents on replayed real work in isolated sandboxes",
        "themes": [
          "evals",
          "agents"
        ],
        "summary": "Public leaderboards help shortlist models, yet they cannot show whether an agent finishes real customer work reliably. Replaying actual user requests with the production model, tools, and permissions inside an isolated sandbox lets teams grade the final system state directly—and test whether the grader itself can be fooled by shortcuts.",
        "application": "Checking the final environment state catches failures that text-only judges miss, and validating every new test against both a known-good fix and a do-nothing baseline keeps silent grader bugs from polluting release gates.",
        "url": "https://x.com/punit_arani/status/2118539893815308737",
        "handle": "@punit_arani",
        "published": "November 5, 2026",
        "related": [
          {
            "label": "Enterprise Evals 101 — full article",
            "url": "https://x.com/i/article/2118060510398820352"
          },
          {
            "label": "Harbor — core concepts",
            "url": "https://www.harborframework.com/docs/core-concepts"
          },
          {
            "label": "Anthropic — Demystifying evals for AI agents",
            "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
          },
          {
            "label": "Hardening Agent Benchmarks with Adversarial Hacker-Fixer Loops",
            "url": "https://arxiv.org/abs/2606.08960"
          },
          {
            "label": "Prime Intellect — Verifiers",
            "url": "https://www.primeintellect.ai/blog/verifiers-v1"
          }
        ]
      },
      {
        "title": "Turning eval labels into a search index for agent traces",
        "themes": [
          "evals",
          "context"
        ],
        "summary": "Eval outputs can double as reusable search indexes alongside dashboard scores. Storing structured labels for requested action, outcome, and recovery next to trace and span IDs lets teams query failure patterns quickly before pulling raw logs. Unreliable labels can still skew retrieval, and the reported search savings exclude the upfront cost of indexing.",
        "application": "Most teams treat eval runs as disposable scorecards, yet indexing the same failure labels turns a growing pile of raw agent transcripts into a searchable map of recurring harness bugs.",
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
        "title": "Triggering voice questions about your iPhone screen in one press",
        "themes": [
          "agents",
          "context"
        ],
        "summary": "A free third-party bot template pairs an iPhone Shortcut with the hardware Action Button. Its demo shows spoken questions answered by notification using a live screenshot, page context, and web search. The setup depends on Grok Bot, and the workflow has not been independently tested here.",
        "application": "Binding an AI assistant directly to a single hardware press removes the copy-paste friction that kills mobile workflows, though shipping full screenshots off-device makes privacy boundaries far easier to cross by accident.",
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
        "title": "Why readable reasoning traces cannot guarantee safe agent actions",
        "themes": [
          "security",
          "evals"
        ],
        "summary": "Google DeepMind reports that Gemini 4 Argon's written reasoning is usually easy to follow, yet prompted evasion exposes real gaps in trace monitoring. Readable thought logs do not guarantee faithful reasoning or safe behavior. At the same time, hiding reasoning on hard coding tasks also hurt both performance and subtlety.",
        "application": "Chain-of-thought logs are useful debugging signals while remaining soft evidence, which is why hard permissions, diff checks, and code-enforced boundaries still have to carry the real security load.",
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
        "title": "Running private AI benchmarks inside hardware-isolated enclaves",
        "themes": [
          "evals",
          "security"
        ],
        "summary": "A Google DeepMind pilot pairs secure hardware enclaves, remote attestation, and PySyft to evaluate Gemini 2.5 Flash Lite on private benchmarks while keeping both model weights and test prompts hidden from the other side. The setup lowers contamination risk, though it still rests on trusted hardware and audited software and says nothing about benchmark quality itself.",
        "application": "Cryptographic enclaves solve the trust problem between labs and external auditors, while for everyday product teams the bigger leakage risk is much simpler—accidentally tuning prompts directly on the held-out examples meant to judge them.",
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
        "title": "Testing agent harness edits with fixed models and trace diffs",
        "themes": [
          "agents",
          "evals"
        ],
        "summary": "Harness² holds model weights completely constant while testing changes to prompts, tools, memory, and orchestration across tasks that lack ground-truth labels. Reported benchmark gains remain scoped research results, and leaving network access open during evaluation can leak public answers into test runs.",
        "application": "Freezing the model while changing one harness lever at a time exposes how much of an agent's perceived intelligence actually lives in tool descriptions, context layout, and retry policy.",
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
        "title": "Keeping unattended agent secrets inside scoped machine keychains",
        "themes": [
          "security",
          "infrastructure"
        ],
        "summary": "Storing read-only 1Password service-account tokens inside the macOS login keychain lets unattended scripts fetch secrets on demand without pasting keys into chat transcripts or hitting repeated biometric prompts. Still, any process running under that same macOS user can read cached values, and stored tokens can go stale.",
        "application": "Pulling scoped credentials per command keeps secrets out of prompts and logs, yet OS-level user isolation still defines the real blast radius whenever local agents run shell tools on a shared machine.",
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
        "title": "Aligning prompts, environments, and graders with real task intent",
        "themes": [
          "evals",
          "agents"
        ],
        "summary": "Reliable reinforcement learning tasks line up four pieces together—a fair prompt, a realistic environment, an accurate verifier, and a clear target skill. Because models quickly exploit weak graders to collect rewards without satisfying human intent, semi-verifiable work still depends on expert human review.",
        "application": "Any gap between what a grader checks and what a human actually wants becomes an invitation for shortcut behavior, making adversarial testing of the grader itself just as important as testing the model.",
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
        "title": "Where durable product value sits when foundation models stay swappable",
        "themes": [
          "product",
          "agents"
        ],
        "summary": "Agent products build lasting value through domain connectors, expert evaluations, clear permission boundaries, human review flows, and failure logs wrapped around swappable models. The post's claims about fragile retention, messy internal data, and emerging agent insurance demand remain informal observations instead of measured market data.",
        "application": "Every time a stronger model ships, thin prompting wrappers evaporate while the surrounding harness—connectors, permission rules, eval suites, and failure logs—compounds in value.",
        "url": "https://x.com/gregisenberg/status/2110414696037716372?s=46",
        "handle": "@gregisenberg",
        "published": "October 14, 2026"
      },
      {
        "title": "Checking visualization tools before calling neural network circuits messy",
        "themes": [
          "research",
          "models"
        ],
        "summary": "A neuron that fires on both cats and cars may be tracking one clean shared shape hidden by a misleading visualization instead of blending unrelated ideas. Using automated agents to scale circuit hypothesis testing remains a working research bet, and large language models are still far from fully mapped.",
        "application": "Strange failure clusters in agent traces often come from how logs were grouped or summarized, so checking raw examples frequently reveals a single mundane harness quirk behind what looked like erratic model behavior.",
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
        "title": "Steering coding agents with concrete product screenshots",
        "themes": [
          "design"
        ],
        "summary": "Coding agents default to generic layouts when steered with vague style adjectives. Giving them real product flows separates layout structure, component adaptation, and motion choices from surface decoration. Note that the post includes sponsored and affiliate links for Mobbin.",
        "application": "Visual examples compress dozens of spacing, density, and hierarchy rules that prose prompts fail to convey, turning UI generation from guesswork into targeted adaptation.",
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
        "title": "Securing large agent environments beyond a single sandbox",
        "themes": [
          "security",
          "agents"
        ],
        "summary": "Once reinforcement learning environments connect live networks, packages, subprocesses, and credentials across thousands of tasks, a lone sandbox is no longer enough. Real security requires least-privilege permissions, constraint training, execution logs stored outside agent write access, tested kill switches, and regular incident drills.",
        "application": "Isolation stops one mistake from spreading, while read-only audit logs and a verified emergency stop determine whether you can actually spot and halt an autonomous run when something drifts.",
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
        "title": "Owning every claim in AI-assisted writing",
        "themes": [
          "writing"
        ],
        "summary": "Generative tools make it effortless to inflate a short prompt into a bloated document, shifting reading effort from writer to audience. A clear team writing policy expects authors to own every claim, write to sharpen thinking, and cut filler ruthlessly.",
        "application": "Cheap generation flips the bottleneck in prose—drafts become free while reader trust and attention get scarcer, rewarding editors who use models to tighten arguments instead of padding word counts.",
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
        "title": "Letting language models inspect huge contexts with code",
        "themes": [
          "context",
          "agents"
        ],
        "summary": "Recursive language models hold a massive prompt inside a code variable so the root model can search, slice, and delegate smaller pieces instead of stuffing everything into one pass. Early benchmarks show encouraging gains, though sample sizes are small and runtime or cost can spike sharply.",
        "application": "Treating long context as an external workspace queried through code avoids the attention decay of giant single prompts, trading fixed context limits for explicit step and latency budgets.",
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
        "title": "Turning failed production traces into steady harness gains",
        "themes": [
          "evals",
          "agents"
        ],
        "summary": "Live production traces surface messy edge cases that clean synthetic benchmarks miss. Grouping failed runs by root cause, adding real failures to an eval suite, tightening prompts from observed errors, and cutting redundant tool calls turns raw logs into durable harness improvements.",
        "application": "The highest-leverage eval cases rarely come from brainstorming edge cases up front—they come straight from production logs where real users and flaky tools already broke the happy path.",
        "url": "https://x.com/manthanguptaa/status/2103000094823817217?s=20",
        "handle": "@manthanguptaa",
        "published": "September 24, 2026"
      },
      {
        "title": "Separating hard AI cost trends from long-range visions",
        "themes": [
          "product",
          "models"
        ],
        "summary": "Making sense of the AI shift requires separating six distinct layers—product visions, service models, macro pressures, compute bets, falling inference prices, and lab metrics. Keeping those layers apart prevents hard cost curves from getting blurred with speculative forecasts.",
        "application": "Product and tooling decisions go sideways when vendor manifestos get treated with the same weight as measured price drops and benchmarked latency curves.",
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
        "title": "Using documentation skills to structure typed model checks",
        "themes": [
          "agents",
          "evals"
        ],
        "summary": "The TypeSafe skill points coding agents to live documentation so they can embed typed model judgments directly in application code, though the skill itself runs no live inference or monitoring. Because model judgments remain probabilistic, even tidy typed checks still require evaluation.",
        "application": "Typed outputs make AI judgments clean to wire into regular code, yet strict schemas guarantee formatting only—the underlying accuracy still depends on testing against labeled examples.",
        "url": "https://x.com/LLMpsycho/status/2101341190150852677",
        "handle": "@LLMpsycho",
        "published": "September 19, 2026"
      },
      {
        "title": "Measuring instruction drift before letting supervisors stop agents",
        "themes": [
          "security",
          "evals"
        ],
        "summary": "Comparing worker outputs and Git diffs against repository rules lets a supervisor model estimate instruction drift mid-run. The approach remains an early experiment instead of a proven safeguard, and a drift warning alone is not reliable grounds to halt execution automatically.",
        "application": "Running a supervisor in shadow mode first separates real off-track runs from noisy false alarms, preventing brittle oversight rules from interrupting valid multi-step work.",
        "url": "https://x.com/JoshARosen/status/2101346654406217965",
        "handle": "@JoshARosen",
        "published": "September 19, 2026"
      },
      {
        "title": "Exposing small agent decisions instead of hiding them in one score",
        "themes": [
          "agents",
          "product"
        ],
        "summary": "Agent runs depend on small bounded choices like routing, risk checks, and context selection that are far easier to audit individually than inside a single blended score. The post's rankings alongside its speed, cost, and zero-hallucination claims remain unverified.",
        "application": "Breaking an agent pipeline into visible small decisions makes failures immediately traceable, whereas collapsing everything into one composite score hides which step actually went wrong.",
        "url": "https://x.com/grok/status/2101071508567150743",
        "handle": "@grok",
        "published": "September 18, 2026"
      },
      {
        "title": "Scaling agent autonomy to blast radius and recoverability",
        "themes": [
          "agents",
          "security"
        ],
        "summary": "Mature codebases hide critical rules in team habits, implicit dependencies, and live traffic. Safe agentic engineering scales autonomy by blast radius, observability, and recoverability—relying on risk zones, behavior-locking tests, and short notes capturing constraints the code never states.",
        "application": "In brownfield codebases, the real danger is rarely syntax bugs—it is silently breaking undocumented invariants that only behavior-locking tests and explicit risk boundaries can protect.",
        "url": "https://addyo.substack.com/p/brownfield-agentic-engineering",
        "published": "September 14, 2026"
      },
      {
        "title": "Separating small decision-model architecture from launch claims",
        "themes": [
          "models",
          "evals"
        ],
        "summary": "Specialized models trained to output discrete choices or calibrated probabilities for routing and ranking can complement text generators on high-volume work. However, vendor launch claims of 20 to 200 times faster speed and 40 to 400 times lower cost require independent measurement.",
        "application": "Routing and triage rarely need a giant text generator to think out loud, making small calibrated decision models worth watching once latency and accuracy hold up on real workload data.",
        "url": "https://x.com/hot_town/status/2100459012315639944?s=20",
        "handle": "@hot_town",
        "published": "September 17, 2026"
      }
    ]
  }
];
