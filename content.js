// Single source of truth for the site. Edit this file only to update content.
// Sources: CV (SPSA application, Oct 2026), resume (Mar 2026), and Ilgaz's own statements.
// Status values: "Published" | "Accepted" | "Under review" | "Working paper" | "In progress" | "Pilot" | "Completed" | "Upcoming"

window.SITE = {
  person: {
    name: "Ilgaz Kuscu",
    goesBy: "John",
    headline: "Computational social scientist trained in physics",
    mission: "I turn video, news and conflict event data into measurements of diplomacy, war and markets, and I build the systems that collect them.",
    affiliation: "MS Data Science, The George Washington University",
    location: "Washington, DC",
    interests: ["Computational social science", "Conflict and complex systems", "Multimodal machine learning", "Forecasting and prediction markets"],
    email: "ilgazkuscu@gmail.com",
    photo: { webp: "img/ilgaz-hero.webp", jpg: "img/ilgaz-hero.jpg" },
    links: {
      github: "https://github.com/ilgazkuscu",
      linkedin: "https://www.linkedin.com/in/ilgazkuscu",
      orcid: "https://orcid.org/0009-0006-0860-7327",
      cv: "files/Ilgaz_Kuscu_CV.pdf"
    }
  },

  // Where I study and do research. Text cards, labeled by role, no logos.
  affiliations: [
    { name: "The George Washington University", role: "MS Data Science, in progress" },
    { name: "GWU Electrical and Computer Engineering", role: "Graduate Research Assistant" },
    { name: "University of Rochester", role: "Research Assistant, remote" },
    { name: "Ludwig Maximilian University of Munich", role: "BS Physics, 2024" },
    { name: "ATLAS Open Data (CERN)", role: "Research via LMU Munich" }
  ],

  about: [
    "From Turkey, studied in Germany, now in Washington, DC.",
    "Follow politics in North America, Europe and the Middle East.",
    "Physics at LMU Munich, data science at GW.",
    "Measure how leaders behave on camera, how violence is distributed, and what the news said before markets moved.",
    "Turkish, English, German, and now Spanish.",
    "Regular at Station DC and Data2DC."
  ],

  categories: ["Predictive Analytics", "AI Automation", "Computational Social Science", "AI Systems", "Physics and Computing", "Machine Learning", "Forecasting"],

  projects: [
    {
      id: "seeing-diplomacy", featured: true,
      slides: [
        { type: "title", kicker: "Accepted, SPSA 2027", title: "Seeing Diplomacy", sub: "Measuring American presidential behavior in 3,500 bilateral meeting videos", note: "With Prof. Cantay Caliskan, University of Rochester" },
        { type: "text", kicker: "The question", title: "What do leaders show that they never say?", body: "Political scientists read summits through speeches, transcripts and official statements. This project asks whether what presidents and their counterparts do on camera carries information about the relationship that words do not." },
        { type: "stats", kicker: "The data", title: "Diplomacy as video", stats: [{ v: "4,200+", l: "bilateral meeting recordings collected" }, { v: "3,382", l: "videos coded" }, { v: "35,000+", l: "leader photos" }, { v: "1,750", l: "world leaders" }] },
        { type: "steps", kicker: "The pipeline", title: "From raw video to political data", steps: [{ h: "Collect", t: "Automated acquisition from multiple public sources" }, { h: "Deduplicate", t: "OpenCV and perceptual hashing" }, { h: "Identify", t: "Face detection and SFace identity validation" }, { h: "Measure", t: "Facial emotion, time-stamped transcripts, multimodal LLMs" }, { h: "Link", t: "Bilateral relations and later cooperation, 90-day and six-month windows" }] },
        { type: "chips", kicker: "What gets measured", title: "Behavior, not just words", chips: ["Facial affect", "Interpersonal distance", "Physical positioning", "Body language", "Dominance and hierarchy", "Agreeableness", "Signals of cooperation", "Signals of tension"] },
        { type: "chips", kicker: "Measurement validity", title: "Every leader checked before any model runs", chips: ["Face detection", "SFace identity validation", "Resolution", "Occlusion", "Pose", "Diversity", "Metadata", "Ethics checks"] },
        { type: "text", kicker: "My part", title: "I built the data layer", body: "The reproducible image pipeline, deduplication and the data-quality and validity checks across 1,750 leaders. I developed the multimodal measurement framework with Prof. Caliskan." },
        { type: "text", kicker: "Where it stands", title: "Accepted at SPSA 2027", body: "Findings will be released with the paper. The results will show association, not causation, and video coverage is uneven across administrations, so validity checks come before headline numbers." }
      ],
      title: "Seeing Diplomacy",
      category: "Computational Social Science",
      status: "Accepted", period: "Jun 2026 - present",
      collaborators: "Prof. Cantay Caliskan, University of Rochester",
      summary: "Turning 3,500 videos of U.S. presidents meeting foreign leaders into structured behavioral data.",
      metrics: [{ v: "4,200+", l: "meeting recordings" }, { v: "3,382", l: "videos coded" }, { v: "1,750", l: "world leaders" }],
      question: "Political scientists study summits through speeches, transcripts and policy outcomes. This project asks whether what leaders do on camera, how they stand, how close they sit, how they react, carries information about the relationship that words do not.",
      method: "A multimodal pipeline: face recognition to identify each leader, facial emotion analysis, time-stamped speech transcription, and multimodal LLMs that score interpersonal distance, body language, dominance and hierarchy, and signals of cooperation and tension. Measures are linked to bilateral relations and later cooperation over 90-day and six-month windows.",
      data: "About 3,500 public YouTube videos of U.S. presidents' bilateral meetings across several administrations, plus a reference set of about 35,000 leader images collected across countries and writing systems.",
      contribution: "I built the image acquisition pipeline from multiple public sources, deduplication with OpenCV and perceptual hashing, and the data-quality checks across 1,750 leaders: face detection, SFace identity validation, resolution, occlusion, pose, metadata and ethics checks. I developed the multimodal measurement framework with Prof. Caliskan.",
      results: "Accepted at the Southern Political Science Association 2027 meeting. Substantive findings will be released with the paper.",
      limitations: "Video coverage is uneven across administrations and countries. Emotion models are trained on non-diplomatic faces, so validity checks matter more than headline accuracy. Results will show association, not causation.",
      reproducibility: "Pipeline built for reruns. Code is not yet public.",
      implications: "Makes elite face-to-face diplomacy measurable at scale, a dimension of international relations that until now was read qualitatively.",
      stack: ["Python", "OpenCV", "imagehash", "SFace", "Speech transcription", "Multimodal LLMs"]
    },
    {
      id: "conflict-power-laws", featured: true,
      slides: [
        { type: "title", kicker: "Working paper", title: "Power Laws in Conflict", sub: "How the size of violent events in Israel-Palestine changes from one period to the next", note: "With Prof. Neil Johnson, in preparation" },
        { type: "text", kicker: "The question", title: "Does the shape of violence shift?", body: "Casualties per event in many wars follow a power law. If the exponent shifts between periods, it may say something about how the conflict is organized, and when it is likely to escalate or stall." },
        { type: "steps", kicker: "The method", title: "From event logs to an exponent", steps: [{ h: "Events", t: "UCDP Georeferenced Event Dataset" }, { h: "Periods", t: "Split the conflict into periods" }, { h: "Fit", t: "Estimate the power-law exponent for each period" }, { h: "Robustness", t: "Test the fitting threshold and period boundaries" }, { h: "Compare", t: "Track how the exponent moves" }] },
        { type: "stats", kicker: "First results", title: "The tail steepened over time", stats: [{ v: "9,453", l: "UCDP conflict events" }, { v: "2.31 → 2.77", l: "power-law exponent, early vs late period, shared threshold" }, { v: "−0.62", l: "open area vs α, active-combat weeks only" }] },
        { type: "text", kicker: "My part", title: "I built the engine", body: "I designed and built the full pipeline on Neil Johnson's fusion-fission theory: a no-look-ahead discrete MLE for α(t), De Bruijn Markov chains on its sign changes, GIS matching of 18 evacuation and corridor maps, and validation." },
        { type: "chips", kicker: "Next", title: "Where this goes", chips: ["Extend the time range", "Ukraine-Russia follow-up", "Time-dependent exponent", "Forecast when wars stall or end"] }
      ],
      title: "Power Laws in Conflict",
      category: "Computational Social Science",
      status: "Working paper", period: "2026 - present",
      collaborators: "Prof. Neil Johnson, The George Washington University",
      summary: "How the size distribution of violent events in Israel-Palestine changes from one period to the next.",
      metrics: [{ v: "α", l: "power-law exponent, estimated by period" }],
      question: "Casualties per event in many wars follow a power law. If the exponent shifts between periods, it may say something about how the conflict is organized and when it is likely to escalate or stall.",
      method: "Estimate the event-size power-law exponent for Israel-Palestine violence by period, building on Neil Johnson's theory of conflict event sizes. Robustness checks on fitting range and period boundaries are in progress.",
      data: "UCDP Georeferenced Event Dataset (GED).",
      contribution: "I built the full estimation engine and ran the analysis.",
      results: "On 9,453 UCDP events and a shared threshold, the exponent rose from 2.31 in the early period to 2.77 in the late period, so the tail steepened. Open area in 18 Gaza restriction maps correlates with α at r = −0.62 across 94 active-combat weeks, and at r = −0.23 once ceasefire weeks are included.",
      limitations: "Exponent estimates depend on the fitting threshold: with each period\'s own threshold the values are 2.95 and 2.77, which compares different parts of the tail. The late tail fits a truncated power law better than a pure one. The map result is a correlation and holds only during active combat.",
      reproducibility: "Public data. Code is not yet public.",
      implications: "Next: extend the time range, a follow-up on Ukraine-Russia, and a time-dependent exponent to test whether wars can be forecast to stall or end.",
      stack: ["Python", "UCDP GED", "Power-law estimation"]
    },
    {
      id: "signalos", featured: true, logo: "img/logos/signalos.jpg", logoFit: "contain", logoBg: "#07130f", logoPad: "0",
      title: "SignalOS",
      category: "Predictive Analytics",
      status: "In progress", period: "Jan 2026 - present",
      collaborators: "Independent",
      summary: "A platform that reads the news through a model and turns it into signals for prediction markets.",
      metrics: [{ v: "0.068", l: "Brier score, vs 0.152 for Polymarket prices" }],
      question: "News moves prediction markets, but it arrives fragmented and in many voices. Can a system that standardizes how each outlet's language changes produce signals before the market moves?",
      method: "LLM-assisted extraction turns unstructured news and prediction-market information into structured signals. The system measures change in each newspaper's language, aggregates across outlets, and replays history to trace each signal to a market question and compare it with what the market did next.",
      data: "News text from multiple outlets and prediction-market questions and prices.",
      contribution: "I built the whole system: extraction, aggregation, historical replay and the web application.",
      results: "Brier score 0.068 against the market's 0.152 on the U.S.-Iran escalation, with probability gaps of up to 40 percentage points. On one Polymarket contract the model said 12% while the market priced 52%; prices later converged to 12%. Now testing on new geopolitical events.",
      limitations: "Results so far come from one family of events. Testing on other events is the next step before the result can be called general.",
      reproducibility: "Historical replay makes every signal traceable to its source text and timestamp.",
      implications: "A test of whether language change in the press carries forecastable information about geopolitical events.",
      stack: ["React", "FastAPI", "PostgreSQL", "LLM extraction"]
    },
    {
      id: "applyos", featured: true, logo: "img/logos/applyos.jpg", logoFit: "contain", logoBg: "#eef0f2", logoPad: "0",
      title: "Apply OS",
      category: "AI Automation",
      status: "Pilot", period: "2026 - present",
      collaborators: "Independent",
      summary: "An agent that finds relevant jobs and completes applications on any applicant tracking system.",
      metrics: [{ v: "3,324", l: "applications in 3 days" }],
      question: "Applying to jobs means filling the same information into hundreds of different forms. Can an agent read each form, adapt to it, and apply only where the candidate fits?",
      method: "A Playwright browser agent that adapts to each applicant tracking system (ATS) and calls an LLM to read and fill forms. A psychometric profile (RIASEC career interests) models each user so the agent can rank fit, and the agent shows the reasons a job fits after a click.",
      data: "Live job postings and each user's profile.",
      contribution: "I designed and built the product. I run its development as a multi-agent loop, with one model planning and reviewing and another implementing, and I score every change.",
      results: "Sent 3,324 relevant applications in 3 days and produced interviews. Now piloting with the first users at GW.",
      limitations: "Volume is not the goal. The next stage targets fewer, better-matched companies and measures interview rate per application.",
      reproducibility: "Private codebase during the pilot.",
      implications: "A working agent on the open web, built around a real user problem rather than a benchmark.",
      stack: ["Python", "Playwright", "LLM APIs", "Psychometric profiling"]
    },
    {
      id: "pact", featured: true,
      slides: [
        { type: "title", kicker: "Paper in preparation: Polytropos", title: "PACT", sub: "Optical-domain computing: how much precision does signal processing need?", note: "With Profs. Guru Venkataramani and Suresh Subramaniam, GWU Electrical and Computer Engineering" },
        { type: "text", kicker: "The question", title: "Linear algebra is the bottleneck", body: "MIMO wireless processing is dominated by linear algebra that costs energy and time. The group works on computing in the optical domain. The question here: how much numerical precision does the algorithm really need?" },
        { type: "steps", kicker: "The approach", title: "Strip the algorithm down", steps: [{ h: "Start", t: "A MIMO algorithm in 64-bit arithmetic" }, { h: "Reduce", t: "Move the arithmetic to 8-bit" }, { h: "Simplify", t: "Rework the singular value decomposition step" }, { h: "Measure", t: "Energy and latency against the 64-bit version" }] },
        { type: "stats", kicker: "Preliminary result", title: "Less energy, less waiting", stats: [{ v: "80%", l: "lower energy and latency, best case" }, { v: "8-bit", l: "down from 64-bit" }] },
        { type: "text", kicker: "Where it stands", title: "Preliminary, not yet published", body: "The accuracy cost of 8-bit arithmetic is still being characterized across workloads. I joined the group as a Graduate Research Assistant in October 2026." }
      ],
      title: "PACT, Optical-Domain Computing",
      category: "Physics and Computing",
      status: "In progress", period: "Oct 2026 - present",
      collaborators: "Profs. Guru Venkataramani and Suresh Subramaniam, GWU ECE",
      summary: "Cutting the energy and latency of signal-processing algorithms with lower precision and optical computation.",
      metrics: [{ v: "80%", l: "less energy and latency, best case, preliminary" }],
      question: "MIMO wireless processing is dominated by linear algebra that is expensive in energy and time. How much precision does it really need?",
      method: "Reduce a MIMO algorithm from 64-bit to 8-bit arithmetic and simplify its singular value decomposition (SVD) step, as part of a group working on computation in the optical domain.",
      data: "Not disclosed before publication.",
      contribution: "Graduate Research Assistant on the project.",
      results: "Preliminary: up to 80% lower energy and latency for the MIMO algorithm.",
      limitations: "Preliminary and unpublished. Accuracy cost at 8-bit is still being characterized across workloads.",
      reproducibility: "Lab-internal until publication.",
      implications: "Lower-precision linear algebra is the same lever that makes large models cheaper to run.",
      stack: ["Python", "Numerical linear algebra", "Quantization"]
    },
    {
      id: "atlas", featured: true, badge: "CERN · ATLAS Open Data", logo: "img/logos/cern.png",
      title: "ATLAS Higgs Diphoton Analysis",
      category: "Physics and Computing",
      status: "Completed", period: "Apr 2024 - Nov 2024",
      collaborators: "LMU Munich, 4-person team working with the ATLAS Open Data team",
      summary: "Rebuilding the 2015-2016 Higgs to two photons analysis as a fast, reusable workflow.",
      metrics: [{ v: "20×", l: "faster processing, best case" }, { v: "50%", l: "more usable data" }, { v: "125 GeV", l: "diphoton mass peak reconstructed" }],
      question: "Can a published particle physics analysis be rebuilt as a transparent workflow that anyone can rerun on open data?",
      method: "Refactored event processing for hierarchical data with Awkward Array in place of pandas, and built an automated validation pipeline for pre-release ATLAS Open Data.",
      data: "ATLAS Open Data, 2015-2016 proton collisions at 13 TeV, 10 fb⁻¹.",
      contribution: "I rewrote the event-processing pipeline and built the validation workflow. Validation found that newly processed datasets produced fewer usable events and weaker fits, which led to stronger quality filtering.",
      results: "Reconstructed the diphoton invariant-mass spectrum and fitted a signal-plus-background model with the Higgs peak near 125 GeV. During the project the Awkward Array rewrite ran up to 20× faster than the pandas workflow, and the quality fixes kept about 50% more usable events.",
      limitations: "A reproduction of a known result on open data, not a new physics measurement. The speed-up was measured on the LMU cluster; the public repository does not yet contain a reproducible benchmark.",
      reproducibility: "Built for reruns and scrutiny on public ATLAS Open Data.",
      implications: "The habit I carry into every project: validate the data before trusting the model.",
      stack: ["Python", "uproot", "Awkward Array", "NumPy", "matplotlib", "ROOT"]
    },
    {
      id: "portwatch", featured: true, logo: "img/logos/portwatch.png", logoFit: "contain", logoBg: "#0e1a2e",
      title: "Trade Disruption Early Warning",
      category: "Forecasting",
      status: "In progress", period: "Sep 2026 - present",
      collaborators: "Independent",
      summary: "Matching port disruptions reported in the news to IMF PortWatch records, before satellite data shows them.",
      metrics: [{ v: "95%", l: "precision on matched events" }],
      question: "Import-dependent economies feel trade shocks first and see them last. Can news give them earlier warning than vessel data?",
      method: "An LLM-assisted pipeline extracts port-disruption events from news and matches them to IMF PortWatch records.",
      data: "News text and IMF PortWatch disruption records.",
      contribution: "I built the extraction and matching pipeline.",
      results: "95% precision on events matched to PortWatch records. The pipeline also surfaces potential disruptions before they appear in satellite vessel data.",
      limitations: "Precision is measured on matched events; recall against all PortWatch events is the next metric to report.",
      reproducibility: "Public data sources.",
      implications: "Earlier warning of trade shocks for developing economies.",
      stack: ["Python", "LLM extraction", "IMF PortWatch"]
    },

    {
      id: "oasis", featured: false, badge: "United Nations Hackathon", logo: "img/logos/un.png",
      title: "OASIS, Pooled Fresh-Food Routing",
      category: "Machine Learning",
      status: "Completed", period: "Apr 2026",
      collaborators: "United Nations Hackathon, Washington, DC",
      summary: "Shared delivery routes and pooled orders to bring fresh produce to corner stores in DC Wards 7 and 8.",
      metrics: [{ v: "30%", l: "lower service cost, estimated" }],
      question: "Corner stores in Wards 7 and 8 place small orders, face minimum order quantities and have weak buying power. How can fresh food reach the stores residents already use?",
      method: "A pooled-routing and resource-allocation framework with shared delivery routes and pooled wholesale orders.",
      data: "Census tract-level data, no individual resident tracking.",
      contribution: "I translated the supply constraints into the optimization framework and pitched it.",
      results: "About 30% lower estimated service cost.",
      limitations: "An estimate from a hackathon model, not a field deployment.",
      reproducibility: "Pitch materials.",
      implications: "Optimization applied to food access, with privacy built in.",
      stack: ["Optimization", "Routing", "Census data"]
    },

    {
      id: "gdp-nowcast", featured: false, badge: "", logo: "img/logos/us.png",
      title: "U.S. GDP Nowcasting",
      category: "Forecasting",
      status: "Completed", period: "Aug 2025 - Dec 2025",
      collaborators: "",
      summary: "A pre-release nowcast of Q3 2025 U.S. real GDP growth.",
      metrics: [{ v: "2.2%", l: "Q3 2025 nowcast, made before release" }],
      question: "How well can high-frequency indicators estimate GDP growth before the official number?",
      method: "ARIMA and ARIMAX(1,1,1) models on FRED indicators, trained on 2011-2024 and evaluated out of sample, in a framework that supports up to 30 indicators.",
      data: "FRED macroeconomic series.",
      contribution: "I built the forecasting framework and the models.",
      results: "Produced a 2.2% nowcast of Q3 2025 real GDP growth before the official release.",
      limitations: "One quarter is one data point; the error needs to be tracked over many releases.",
      reproducibility: "Public FRED data.",
      implications: "A base for systematic nowcasting.",
      stack: ["Python", "statsmodels", "pandas"]
    },



    {
      id: "imf-geopulse", featured: false, badge: "IMF GeoPulse", logo: "img/logos/imf.png",
      title: "IMF GeoPulse",
      category: "Forecasting",
      status: "Upcoming", period: "Spring 2027",
      collaborators: "GWU Data Science capstone",
      summary: "Capstone project on the IMF GeoPulse project. One of 3 students selected.",
      metrics: [],
      question: "Scope to be defined with the project team in Spring 2027.",
      method: "To be defined.",
      data: "To be defined.",
      contribution: "Selected as one of 3 students.",
      results: "Starts Spring 2027.",
      limitations: "Not started.",
      reproducibility: "Not applicable yet.",
      implications: "Applied geopolitical data science with an international institution's data.",
      stack: []
    }
  ],

  community: [
    { name: "DataPol Club", tag: "Launching soon", text: "A GWU club where data science, international relations and history students work through ongoing crises together." },
    { name: "GW Finance Club", tag: "Member", text: "Advised the president on projects with the IMF and World Bank Group." },
    { name: "Outside work", tag: "", text: "Piano, chess, golf and strength training." }
  ],
  interests: [
    { name: "Political Science", text: "How leaders and armed groups behave in crises, measured from meeting videos, conflict event logs and evacuation maps." },
    { name: "Information and Markets", text: "How news repeats across outlets, and when it moves before prediction-market prices." },
    { name: "Physics and Networks", text: "Statistical models of collective behavior, from Higgs searches in ATLAS Open Data at CERN to power laws and fusion-fission networks in conflict." },
    { name: "Photonic Computing", text: "How to program optical accelerators so that reconfiguring the hardware does not dominate the cost." },
    { name: "Data Science", text: "The pipelines and statistical models behind the other four areas, from conflict event logs and news streams to collision data." }
  ],
  research: {
    lead: "Truth: whatever survives every source. In diplomacy it hides behind the official statement, in markets it is entangled with noise, in a war it sits in the tail of the distribution. I build the measurements that pull it out.",
    threads: [
      { title: "Faces, not statements", text: "What leaders do on camera when the communiqué says something else, and how the tail of violence moves during a war. Read from 3,500 meeting videos, conflict event logs and evacuation maps.", href: "#section-papers", cta: "Papers" },
      { title: "Signal in the noise", text: "Ten outlets repeating one source are one observation. SignalOS weights the news for that, then puts its estimate up against prediction-market prices.", href: "p/project-signalos.html", cta: "Project" },
      { title: "Light, rewired", text: "Light multiplies matrices fast; reprogramming the chip is what costs. Polytropos programs photonic accelerators by hardware state and skips redundant reconfigurations, cutting latency and energy about 80% on target workloads.", href: "p/paper-polytropos.html", cta: "Polytropos" }
    ],
    next: "Next, I want to use the timing of evacuation orders and summits as natural experiments, to move from correlation to cause.",
    tools: "Toolkit: statistics, machine learning, computer vision and LLMs, and the habit of trying to break my own results."
  },
  projectPages: {
    signalos: { aff: "Independent project", code: "https://github.com/ilgazkuscu/SignalOS", status: "In active development since January 2026." },
    portwatch: { aff: "", code: "", status: "Applied project." },
    "imf-geopulse": { aff: "The George Washington University, capstone", code: "", status: "Starts Spring 2027." },
    oasis: { aff: "United Nations hackathon", code: "", status: "Hackathon project." },
    "gdp-nowcast": { aff: "", code: "", status: "Applied project." },
    applyos: { aff: "Independent project", code: "", status: "Piloting with first users at GW." },
    atlas: { aff: "LMU Munich, ATLAS Open Data", code: "https://github.com/ilgazkuscu/CERN-THESIS", status: "Completed November 2024.", img: ["img/projects/atlas-diphoton.png", "Diphoton invariant mass spectrum with signal plus background fit", "Diphoton invariant-mass spectrum from ATLAS Open Data (13 TeV, 10 fb$^{-1}$) after photon identification, transverse-momentum, isolation and pseudorapidity cuts, with a fourth-order polynomial background and a signal-plus-background fit at $m_H = 125$ GeV. The lower panel shows data minus background."] }
  },
  paperOrder: ["seeing-diplomacy", "conflict-power-laws", null, "pact"],
  portfolioOrder: ["signalos", "portwatch", "imf-geopulse", "oasis", "gdp-nowcast", "applyos", "atlas"],

  publications: [
    {
      kind: "Conference paper",
      authors: ["Cantay Caliskan", "Ilgaz Kuscu"],
      title: "Seeing Diplomacy: Measuring American Presidential Behavior in 3,500 Bilateral Meeting Videos",
      venue: "Southern Political Science Association (SPSA) Annual Meeting", date: "2027",
      status: "Accepted", thumb: "seeing-diplomacy", venueLogo: "img/logos/spsa.png", cover: "img/papers/sd-reagan-hussein.jpg",
      line: "A computer-vision dataset of about 3,500 bilateral meeting videos and 35,000+ photos of 1,750 world leaders.",
      abstract: "Treats presidential diplomatic video as behavioral data. A multimodal framework combining face recognition, facial emotion analysis, speech transcription and multimodal LLMs measures affect, distance, body language, hierarchy and signals of cooperation and tension, and tests whether they track the state of bilateral relations beyond what leaders say.",
      project: "seeing-diplomacy"
    },
    {
      kind: "Submitted manuscript",
      authors: ["Melik Ozolcer", "Ilgaz Kuscu", "Sang Won Bae"],
      title: "Learning to Act on Permission History",
      venue: "ACL Rolling Review", date: "Oct 2026",
      status: "Under review", thumb: "permission-history", venueLogo: "img/logos/acl-arr.svg", cover: "img/papers/ph-cover.svg",
      line: "Teaching AI agents to remember which approvals still stand: act on approved work, skip what was withdrawn.",
      abstract: "",
      project: null
    },
    {
      kind: "Research paper",
      authors: ["A. Suvizi", "Ilgaz Kuscu", "Guru Venkataramani"],
      title: "Polytropos: State-Aware Matrix Programming of Photonic Accelerators",
      venue: "IEEE Computer Architecture Letters (CAL)", date: "",
      status: "In preparation", thumb: "pact", venueLogo: "img/logos/ieee.svg", cover: "img/papers/polytropos-cover.jpg", coverPos: "center 55%",
      line: "Programming photonic accelerators by hardware state, which cuts latency and energy about 80% on target workloads.",
      abstract: "",
      project: "pact"
    },
    {
      kind: "Working paper",
      authors: ["Ilgaz Kuscu", "Neil F. Johnson"],
      title: "Event-Size Power Laws and Phase Shifts in Israel-Palestine Conflict",
      venue: "", date: "",
      status: "In preparation", thumb: "conflict-power-laws", venueLogo: "", cover: "img/papers/pl-cover.png",
      line: "Time-varying power-law exponents on 9,453 UCDP events, tested against Johnson\'s fusion-fission model and 18 Gaza restriction maps.",
      abstract: "Estimates how the power-law exponent of conflict event sizes changes by period, using UCDP GED.",
      project: "conflict-power-laws"
    }
  ],

  experience: [
    { when: "Oct 2026 - present", role: "Graduate Research Assistant", org: "GWU Electrical and Computer Engineering", text: "Optical-domain computing with Profs. Guru Venkataramani and Suresh Subramaniam. Preliminary: up to 80% lower energy and latency for a MIMO algorithm.", project: "pact" },
    { when: "Jun 2026 - present", role: "Research Assistant (remote)", org: "University of Rochester", text: "With Prof. Cantay Caliskan. Built the image and validation pipelines behind a multimodal study of 3,500 presidential meeting videos, accepted at SPSA 2027.", project: "seeing-diplomacy" },
    { when: "Jan 2026 - present", role: "Builder, SignalOS", org: "Independent project", text: "AI platform that reads the news through a model and turns it into signals for prediction markets. React, FastAPI, PostgreSQL.", project: "signalos" },
    { when: "Apr 2024 - Nov 2024", role: "Research Assistant", org: "LMU Munich, ATLAS Open Data (CERN)", text: "Rebuilt the 2015-2016 Higgs diphoton analysis: up to 20× faster processing, about 50% more usable data.", project: "atlas" }
  ],

  education: [
    { when: "Expected May 2027", degree: "MS Data Science", org: "The George Washington University", logo: "", text: "Financial Advisor, GWU Data Science Association. Founder, DataPol Club." },
    { when: "Completed Nov 2024", degree: "BS Physics", org: "Ludwig Maximilian University of Munich", logo: "", text: "Research on ATLAS Open Data (CERN): rebuilt the Higgs diphoton analysis." }
  ],

  honors: [
    { year: "2027", icon: "SP", title: "Conference paper accepted", issuer: "Southern Political Science Association", text: "Seeing Diplomacy, with Prof. Cantay Caliskan." },
    { year: "2026", icon: "IM", title: "IMF GeoPulse capstone", issuer: "GWU Data Science", text: "One of 3 students selected." },
    { year: "2026", icon: "UN", title: "United Nations Hackathon", issuer: "Washington, DC", text: "Pitched OASIS, pooled fresh-food routing for Wards 7 and 8." },
    { year: "2026", icon: "LA", title: "LAI Data Visualization Competition", issuer: "The George Washington University", text: "Found that active donors collect 46% more items per visit across 877 visits." },
    { year: "", icon: "AI", title: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", text: "" },
    { year: "", icon: "CP", title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", text: "" }
  ],

  // Tech stack row (template: "Trusted By Leading Brands"). icon = devicon class.
  stack: [
    { name: "Python", icon: "devicon-python-plain" },
    { name: "PyTorch", icon: "devicon-pytorch-original" },
    { name: "scikit-learn", icon: "devicon-scikitlearn-plain" },
    { name: "pandas", icon: "devicon-pandas-plain" },
    { name: "NumPy", icon: "devicon-numpy-plain" },
    { name: "OpenCV", icon: "devicon-opencv-plain" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
    { name: "FastAPI", icon: "devicon-fastapi-plain" },
    { name: "React", icon: "devicon-react-original" },
    { name: "Playwright", icon: "devicon-playwright-plain" },
    { name: "Docker", icon: "devicon-docker-plain" },
    { name: "R", icon: "devicon-r-plain" }
  ],

  tools: "Python, SQL, R, PostgreSQL, FastAPI, React, pandas, NumPy, scikit-learn, XGBoost, statsmodels, OpenCV, nltk, Playwright, Plotly Dash, Tableau, Git, Docker",
  languages: "English, Turkish, German, Spanish"
};

// Project decks (Stanford house style). One claim per slide title; bullets at most 12 words.
// ch = chapter shown in the footer tracker. cite = footer source. tex = LaTeX formula (KaTeX).
// Paper pages (arXiv-style): keyed by the project id of each publication, or "permission-history".
window.SITE.paperPages = {
 "seeing-diplomacy": {
  "pid": "seeing-diplomacy",
  "img": "img/papers/sd-reagan-hussein.jpg",
  "imgAlt": "Ronald Reagan and King Hussein of Jordan seated in the Oval Office, both smiling",
  "imgCap": "Ronald Reagan and King Hussein of Jordan, Oval Office, December 21, 1982. The face classifier gives P(happy) = 1.00 for both leaders. Frame from Cantay Caliskan's public video of the project.",
  "aff": [
   [
    "Cantay Caliskan",
    "University of Rochester"
   ],
   [
    "Ilgaz Kuscu",
    "The George Washington University"
   ]
  ],
  "absLabel": "Abstract",
  "abstract": "Bilateral meetings between national leaders are central events in international diplomacy, but political scientists typically study these encounters through speeches, transcripts, official statements, and subsequent policy outcomes. This paper asks whether the visual behavior of American presidents during face-to-face diplomacy with foreign leaders provides systematic information about interstate relationships that is not captured by words alone. We assemble approximately 3,500 publicly available YouTube videos documenting recorded bilateral encounters between U.S. presidents and foreign leaders across multiple presidential administrations. We develop a scalable multimodal measurement framework combining face recognition, facial emotion analysis, time-stamped speech transcription, and multimodal large language models to transform diplomatic video into structured political data. The resulting measures capture facial affect and higher-level features of interpersonal behavior, including physical positioning, interpersonal distance, body language, dominance and hierarchy, agreeableness, and observable signals of cooperation and tension. We connect these measures to the political context surrounding each encounter and to indicators of bilateral relations and subsequent international cooperation. The project evaluates whether the visually observable behavior of American presidents and their foreign counterparts systematically corresponds to the state and trajectory of bilateral relationships and whether it provides information beyond leaders' verbal communication and conventional political indicators. More broadly, the paper introduces a computational framework for treating presidential diplomatic video as behavioral data and demonstrates how multimodal models can make previously difficult-to-measure dimensions of elite international interaction available for systematic political analysis.",
  "fig": "pipeline-sd",
  "figCap": "The measurement pipeline, from public meeting video to structured political data.",
  "key": [
   [
    "Key result",
    "Within a leader, verbal positivity and facial positivity are unrelated across meetings ($r = 0.03$), so transcripts miss a separate behavioral channel. Most display variance lies across meetings rather than across leaders, which means expressions track the meeting more than the politician's personality."
   ],
   [
    "Next step",
    "Leader-specific behavioral baselines, then a test of whether deviations from them track shifts in bilateral relations before and after each meeting."
   ]
  ],
  "pdf": "",
  "note": "Paper forthcoming at the SPSA 2027 Annual Meeting."
 },
 "permission-history": {
  "pid": "permission-history",
  "aff": [
   [
    "Melik Ozolcer",
    ""
   ],
   [
    "Ilgaz Kuscu",
    "The George Washington University"
   ],
   [
    "Sang Won Bae",
    ""
   ]
  ],
  "absLabel": "",
  "abstract": "AI agents that use tools must keep doing work a user approved and stop work the user later withdrew. This project studies how agents track that permission history across a conversation.",
  "fig": "permission-cf",
  "figCap": "Simplified from the paper's Figure 2. Only the earlier decisions about A change; the final message is identical, so a model has to read the history to act correctly.",
  "key": [["Motivation", "Agents that act for a user, such as cancelling orders or editing contacts, often get approval early in a conversation and a change of mind later. An agent that ignores a withdrawal does work the user no longer wants, and an agent that forgets an approval stops work the user still wants, so both errors matter."]],
  "pdf": "",
  "note": "Under review at ACL Rolling Review, October 2026."
 },
 "pact": {
  "pid": "polytropos",
  "aff": [
   [
    "A. Suvizi",
    ""
   ],
   [
    "Ilgaz Kuscu",
    "The George Washington University"
   ],
   [
    "Guru Venkataramani",
    "The George Washington University"
   ]
  ],
  "absLabel": "Summary",
  "abstract": "Photonic accelerators compute matrix operations with light, which changes the cost model of programming them: every reconfiguration of the hardware costs latency and energy. We examine reconfiguration from first principles and propose a state-aware method that skips operations that leave the hardware state unchanged. On target workloads the method reduces latency and energy by about 80%. Replicating published results before comparison revealed discrepancies of up to 3x.",
  "fig": "pact",
  "figCap": "Schematic of an optical computing element: one input beam split into several outputs.",
  "key": [
   [
    "Key result",
    "About 80% lower latency and energy on target workloads, because redundant reconfiguration operations are skipped. The result is preliminary and limited to the target workloads."
   ]
  ],
  "pdf": "",
  "note": "In preparation for IEEE Computer Architecture Letters (CAL)."
 },
 "conflict-power-laws": {
  "pid": "power-laws",
  "aff": [
   [
    "Ilgaz Kuscu",
    "The George Washington University"
   ],
   [
    "Neil F. Johnson",
    "The George Washington University"
   ]
  ],
  "credit": ["img/papers/ucdp-uu.png","Data: UCDP Georeferenced Event Dataset v26.1, Uppsala Conflict Data Program, CC BY 4.0"],
  "absLabel": "Abstract",
  "abstract": "Casualties per event in many wars follow a power law, and Neil F. Johnson's fusion-fission model explains why. We ask how the exponent of that law changes during the Israel-Palestine conflict and whether it moves with the space left open to civilians in Gaza. We use 9,453 UCDP GED v26.1 events from 2001 to 2025, 7,510 of them after 7 October 2023, and 18 dated Gaza restriction maps. We estimate the exponent by discrete Hurwitz-zeta maximum likelihood with Clauset-Shalizi-Newman threshold selection, in trailing 91-day windows that use only past events. On a shared threshold the exponent rises from 2.31 in the early period to 2.77 in the late period, so the tail steepened. Open area correlates with the exponent during active combat, a correlation and not a causal estimate.",
  "imgs": [
  ["img/papers/pl-map.png", "Map of Gaza evacuation-order blocks shaded by number of orders", "Gaza evacuation-order blocks shaded by the number of dated orders that covered each block, 8,524 block orders on 155 maps from October 2023 to December 2025; darker means more orders. Blue lines are the Netzarim and Philadelphi corridors."],
   [
    "img/papers/pl-ccdf.svg",
    "Log-log event-size distributions for the early and late periods with power-law fits",
    "Share of events with at least $s$ fatalities in the early period (October 2023 to June 2024, 2,633 events) and the late period (July 2024 to December 2025, 4,877 events), with discrete power-law fits above each period's own threshold."
   ],
   [
    "img/papers/pl-alpha-time.svg",
    "Gaza exponent alpha over time with confidence bands",
    "Gaza exponent $\\alpha(t)$ over trailing 91-day windows ($s_{\\min} = 5$) with 95% bands; each date uses only past events. The dotted line is the fusion-fission benchmark $\\alpha = 2.5$."
   ]
  ],
  "fig": "",
  "figCap": "",
  "key": [
 [
  "Key result",
  "On a shared threshold ($s_{\\min} = 8$) the exponent rises from 2.31 in the early period to 2.77 in the late period (likelihood-ratio $p < 0.01$), so the tail steepened and large events took a smaller share of the violence. The rolling Gaza exponent shows the same rise in Figure 3. With each period's own threshold the values are 2.95 and 2.77, but that compares different parts of the tail, so it is not evidence of a flatter tail. The late tail fits a truncated power law better than a pure one."
 ],
 [
  "Second result",
  "Open area in the restriction maps correlates with $\\alpha$ at $r = -0.62$ across 94 active-combat weeks ($p = 0.02$ with an effective sample of 13). This is a correlation, not a causal estimate."
 ],
 [
  "Checks against our own results",
  "With truce and ceasefire weeks included, the open-area correlation falls to $r = -0.23$ ($p = 0.33$), so it holds only during active combat. UNOSAT satellite counts of damaged structures correlate with the exponent at $r = 0.81$ in levels across 14 passes but $r = 0.19$ in first differences, so the level correlation mostly reflects a shared trend. Regime persistence depends on cadence: on weekly bins the sign of $\\Delta\\alpha$ repeats in 36.96% of steps, on overlapping daily windows in 56.70%, and part of the second figure comes from the overlap itself."
 ],
 [
  "Validation",
  "The browser estimator reproduces the SciPy reference exponents to within $1.2 \\cdot 10^{-7}$ (early) and $4 \\cdot 10^{-8}$ (late). Truncation tests use a boundary-corrected likelihood ratio with a $\\tfrac{1}{2}\\chi^2_1$ null. An automated verification suite passes 42 of 42 checks. The interactive explorer stays private until the paper is out."
 ]
],
  "pdf": "",
  "note": "In preparation, working paper with Prof. Neil F. Johnson, The George Washington University."
 }
};

window.SITE.chapters = ["Motivation", "Method", "Result", "Open questions"];
window.SITE.decks = {
  "seeing-diplomacy": {
    cite: "Caliskan and Kuscu, SPSA 2027; Kuscu CV, Dec 2026",
    cover: { title: "Leader behavior on camera can be measured as data", text: "Seeing Diplomacy is a study of how U.S. presidents behave in recorded bilateral meetings with foreign leaders.", meta: "Cantay Caliskan and Ilgaz Kuscu. Accepted, Southern Political Science Association Annual Meeting 2027." },
    slides: [
      { ch: "Motivation", title: "Transcripts miss what leaders show in the room", bullets: ["Summits are studied through speeches, transcripts and statements", "Video records posture, distance and expression, which text leaves out", "So video can add a channel to the study of diplomacy"] },
      { ch: "Method", title: "We collected 4,200+ meeting recordings and coded 3,382", bullets: ["35,000+ photos of 1,750 world leaders for identity checks", "Perceptual-hash deduplication, so each meeting counts once", "Leaders as a network: 1,750 nodes, 4,200+ meeting ties"] },
      { ch: "Method", title: "Emotion models misread composed leaders, so we validate", bullets: ["Off-the-shelf classifiers scored calm faces as negative", "We paired computer vision with a manual coding protocol", "Automated checks: identity, resolution, occlusion, pose, metadata"] },
      { ch: "Result", title: "Verbal and facial positivity are unrelated within a leader", bullets: ["Correlation is about zero, so transcripts miss a separate channel", "Most display variance is across meetings, not across leaders"], tex: "r = 0.03", look: "Within-leader correlation of verbal and facial positivity across meetings." },
      { ch: "Open questions", title: "Pooling presidents needs leader-specific baselines first", bullets: ["Each president has his own resting body language", "Test whether deviations from baseline track bilateral relations", "Relations measured before and after meetings with sentiment analysis"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "conflict-power-laws": {
    cite: "Kuscu and Johnson, in preparation; Kuscu CV, Dec 2026",
    cover: { title: "The tail of Israel-Palestine violence steepened over time", text: "This project estimates how the size distribution of violent events changes during one conflict.", meta: "Ilgaz Kuscu and Neil F. Johnson. Event-Size Power Laws and Phase Shifts in Israel-Palestine Conflict. In preparation." },
    slides: [
      { ch: "Motivation", title: "One exponent for a whole war hides calm and escalation", bullets: ["Johnson's fusion-fission model predicts power-law event sizes", "A single exponent averages over regime changes", "So we estimate the exponent as it moves in time"], tex: "P(s) \\propto s^{-\\alpha}", look: "Probability of an event of size $s$; a smaller $\\alpha$ means a heavier tail." },
      { ch: "Method", title: "We estimate $\\alpha(t)$ on 9,453 UCDP events, no look-ahead", bullets: ["Discrete maximum likelihood, normalized by the Hurwitz zeta function", "The rolling estimator uses only past events, so it runs live", "Sign changes of $\\Delta\\alpha(t)$ form De Bruijn graphs $B(2, 3)$"], tex: "p(s) = \\frac{s^{-\\alpha}}{\\zeta(\\alpha, s_{\\min})}", look: "Discrete power law above the cutoff $s_{\\min}$; UCDP events up to December 2025." },
      { ch: "Result", title: "On a shared threshold, $\\alpha$ rises from 2.31 to 2.77", bullets: ["A larger exponent gives large events a smaller share", "The earlier 2.95 to 2.77 compared thresholds of 22 and 8"], tex: "s_{\\min} = 8:\\quad \\hat{\\alpha}_{\\text{early}} = 2.31 \\;\\rightarrow\\; \\hat{\\alpha}_{\\text{late}} = 2.77", look: "Likelihood-ratio test, $p < 0.01$; early is October 2023 to June 2024, late is July 2024 to December 2025." },
      { ch: "Result", title: "Open area tracks $\\alpha$ in combat weeks, $r = -0.62$", bullets: ["18 Gaza restriction maps, 94 active-combat weeks", "With ceasefire weeks included, $r = -0.23$", "A correlation, not a cause"] },
      { ch: "Open questions", title: "Does $\\alpha(t)$ move before escalation or after it?", bullets: ["Extend the time range further back", "Ukraine-Russia as a second case", "Test whether $\\alpha(t)$ forecasts when wars stall or end"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "signalos": {
    cite: "Kuscu CV, Dec 2026; SignalOS dashboard",
    cover: { title: "SignalOS scored a Brier of 0.068 against the market's 0.152", text: "SignalOS is a news-based political forecasting platform that turns news text into event probabilities.", meta: "Built by Ilgaz Kuscu, January 2026 to present. FastAPI, PostgreSQL, React." },
    slides: [
      { ch: "Motivation", title: "Outlets that echo one source are not independent evidence", bullets: ["Restricted media often repeat one state-aligned signal", "Counting each copy inflates confidence in one view", "So reports are weighted by how dependent their sources are"] },
      { ch: "Method", title: "We turn changes in each paper's language into a probability", bullets: ["LLM-assisted coding turns news text into structured measures", "Each outlet's language change is standardized, then aggregated", "A hazard-rate model converts the signal into event probabilities"] },
      { ch: "Result", title: "On U.S.-Iran markets SignalOS beat Polymarket prices", bullets: ["Probability gaps with the market reached 40 percentage points", "One contract: model 12%, market 52%; prices later fell to 12%"], tex: "\\mathrm{BS} = \\frac{1}{N}\\sum_{i=1}^{N}(p_i - o_i)^2,\\quad 0.068 \\text{ vs } 0.152", look: "Brier score: mean squared error of forecast $p_i$ against outcome $o_i \\in \\{0,1\\}$; lower is better." },
      { ch: "Open questions", title: "One escalation is one test, so generalization is open", bullets: ["Testing the same model on new geopolitical events", "Brier-score leaderboard to compare methods over time"], link: { label: "Dashboard", href: "https://projectzero-dashboard.vercel.app/showcase" }, link2: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "applyos": {
    cite: "Apply OS pilot, Dec 2026",
    cover: { title: "Apply OS sent 3,324 relevant applications in 3 days", text: "Apply OS is an agent that finds relevant jobs and completes applications on any applicant tracking system (ATS).", meta: "Built by Ilgaz Kuscu. Pilot with first users at GW." },
    slides: [
      { ch: "Motivation", title: "Every application repeats the same data in a new form", bullets: ["Each ATS has its own form layout and fields", "So an agent has to read each form, not fill a template"] },
      { ch: "Method", title: "A browser agent reads each form and an LLM fills it", bullets: ["Playwright drives the browser across ATS platforms", "A RIASEC career-interest profile ranks fit for each user", "The reasons a job fits are shown on request"] },
      { ch: "Result", title: "3,324 applications in 3 days led to interviews", bullets: ["Applications went only to jobs ranked relevant", "First users at GW now run the pilot"] },
      { ch: "Open questions", title: "The next stage measures interviews per application", bullets: ["Fewer, better-matched companies per user", "Interview rate as the main metric"], link: { label: "Code", href: "https://github.com/ilgazkuscu", note: "private during the pilot" } }
    ]
  },
  "pact": {
    cite: "Suvizi, Kuscu and Venkataramani, in preparation; Kuscu CV, Dec 2026",
    cover: { title: "Reconfiguring by state saves about 80% latency and energy", text: "PACT is our work on programming photonic accelerators, which compute matrix operations with light.", meta: "A. Suvizi, Ilgaz Kuscu and Guru Venkataramani. Polytropos: State-Aware Matrix Programming of Photonic Accelerators. In preparation. With Prof. Suresh Subramaniam, GWU ECE." },
    slides: [
      { ch: "Motivation", title: "Photonic hardware spends time on redundant reconfiguration", bullets: ["Moving from electronic to photonic computing changes the cost model", "Each reconfiguration adds latency and energy", "So operations that repeat a state are wasted"] },
      { ch: "Method", title: "We examine reconfiguration from first principles", bullets: ["Model which operations change the hardware state", "Skip operations that leave the state unchanged", "Replicate published results before comparing"] },
      { ch: "Result", title: "About 80% lower latency and energy on target workloads", bullets: ["Preliminary, measured on target workloads only", "Replication found discrepancies of up to $3\\times$ in published results"] },
      { ch: "Open questions", title: "Does the saving hold beyond the target workloads?", bullets: ["Characterize accuracy and cost across workloads", "Paper in preparation with the group"], link: { label: "Code", href: "https://github.com/ilgazkuscu", note: "lab-internal until publication" } }
    ]
  },
  "atlas": {
    cite: "Kuscu CV, Dec 2026; ATLAS Open Data",
    cover: { title: "Our rebuilt ATLAS diphoton analysis runs up to $20\\times$ faster", text: "ATLAS Open Data is CERN's public release of proton collision data from the ATLAS detector.", meta: "Research Assistant, LMU Munich, April to November 2024. Four-person team with the ATLAS Open Data team." },
    slides: [
      { ch: "Motivation", title: "A published analysis should rerun on open data", bullets: ["The 2015 to 2016 Higgs to two photons analysis", "Rebuilt as a transparent workflow that others can rerun"] },
      { ch: "Method", title: "Awkward Array replaced pandas for nested event data", bullets: ["Billion-event datasets at petabyte scale", "Nested particle lists fit Awkward Array, so fewer copies", "Automated validation and anomaly checks on pre-release data"] },
      { ch: "Result", title: "Up to $20\\times$ faster, with about 50% more usable events", bullets: ["Validation showed new datasets yielded fewer usable events", "Stronger filtering recovered them; the peak near 125 GeV appears"] },
      { ch: "Open questions", title: "This reproduces a known result, not a new measurement", bullets: ["The workflow is built for reruns and scrutiny", "The same validation habit carries into every later project"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "portwatch": {
    cite: "Kuscu CV, Dec 2026; built on public IMF PortWatch data",
    cover: { title: "News flags port disruptions with 95% precision", text: "This project extracts port-disruption events from news and matches them to IMF PortWatch records.", meta: "Independent project by Ilgaz Kuscu, September 2026 to present. Built on public IMF PortWatch data." },
    slides: [
      { ch: "Motivation", title: "Import-dependent economies see trade shocks late", bullets: ["Satellite vessel data shows a disruption after it starts", "News often reports it earlier, so news can warn first"] },
      { ch: "Method", title: "An LLM pipeline extracts disruptions and matches records", bullets: ["Events extracted from news text with an LLM", "Each event matched to a PortWatch disruption record"] },
      { ch: "Result", title: "95% of matched events agree with PortWatch records", bullets: ["Some disruptions surface before satellite vessel data shows them"], tex: "\\text{precision} = \\frac{TP}{TP + FP} = 0.95", look: "$TP$: matched events PortWatch confirms; $FP$: matched events it does not confirm." },
      { ch: "Open questions", title: "Recall against all PortWatch events is not yet measured", bullets: ["Precision alone does not show missed disruptions", "Recall is the next number to report"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "oasis": {
    cite: "OASIS pitch, United Nations Hackathon, Washington, DC, April 2026",
    cover: { title: "Pooled routing cuts estimated delivery cost about 30%", text: "OASIS is a routing and ordering plan for delivering fresh produce to corner stores in Washington, DC Wards 7 and 8.", meta: "Pitched at the United Nations Hackathon, Washington, DC, April 2026." },
    slides: [
      { ch: "Motivation", title: "Corner stores in Wards 7 and 8 cannot buy fresh food cheaply", bullets: ["Small orders, minimum order quantities, weak buying power", "Residents already shop at these stores, so supply them there"] },
      { ch: "Method", title: "Stores share delivery routes and pool wholesale orders", bullets: ["Pooled orders meet supplier minimums", "Shared routes split the delivery cost", "Tract-level data only, with no resident tracking"] },
      { ch: "Result", title: "About 30% lower estimated service cost", bullets: ["An estimate from the hackathon model, not a field deployment"] },
      { ch: "Open questions", title: "A pilot would test the estimate with real stores", bullets: ["Measure delivered cost per store against the model"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "gdp-nowcast": {
    cite: "Kuscu CV, Dec 2026; FRED",
    cover: { title: "Our model nowcast Q3 2025 U.S. real GDP growth at 2.2%", text: "A nowcast is an estimate of the current quarter's GDP growth made before the official release.", meta: "Ilgaz Kuscu, August to December 2025." },
    slides: [
      { ch: "Motivation", title: "Official GDP arrives weeks after the quarter ends", bullets: ["Monthly indicators arrive earlier", "So they can estimate growth before the release"] },
      { ch: "Method", title: "An ARIMAX(1,1,1) model on FRED indicators", bullets: ["Trained on 2011 to 2024, evaluated out of sample", "Framework supports up to 30 indicators"], tex: "\\Delta y_t = c + \\phi\\,\\Delta y_{t-1} + \\theta\\,\\varepsilon_{t-1} + \\beta^{\\top} x_t + \\varepsilon_t", look: "$y$: real GDP; $x_t$: monthly FRED indicators; one autoregressive and one moving-average term." },
      { ch: "Open questions", title: "One quarter is one data point, so track error over releases", bullets: ["The 2.2% nowcast was made before the official release", "Error needs many quarters to judge"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "imf-geopulse": {
    cite: "Kuscu CV, Dec 2026",
    cover: { title: "The IMF GeoPulse capstone starts in spring 2027", text: "IMF GeoPulse is a GWU Data Science capstone with the IMF on geopolitical data.", meta: "One of 3 students selected. Spring 2027." },
    slides: [
      { ch: "Method", title: "We apply optimization methods to geopolitical data", bullets: ["Scope set with the project team in spring 2027"] },
      { ch: "Open questions", title: "Results will be added when the capstone runs", bullets: ["Nothing is reported before the work starts"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  }
};
