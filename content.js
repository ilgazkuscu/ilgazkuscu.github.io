// Single source of truth for the site. Edit this file only to update content.
// Sources: CV (SPSA application, Oct 2026), resume (Mar 2026), and Ilgaz's own statements.
// Status values: "Published" | "Accepted" | "Under review" | "Working paper" | "In progress" | "Pilot" | "Completed" | "Upcoming"

window.SITE = {
  // Switches for features turned off on Dec 21, 2026 to match plain academic sites.
  // Nothing was deleted: set a value to true to bring that feature back.
  //   headliner: the fixed bar at the top.   bioHighlights: the <mark> highlights in the bio.
  //   blogNavBadge: the "new" tag on the blog menu item.   blogDrafts: draft posts listed on the blog page.
  switches: { headliner: true, bioHighlights: false, blogNavBadge: true, blogDrafts: false },

  // Fixed headline bar at the top of the site. Shown when switches.headliner is true.
  headliner: { tag: "New", date: "Dec 2026", text: "DataPol Club: is France heading for another May 1968?", href: "p/datapol-france.html", flag: "fr" },

  // News table on the home page, newest first. html may contain links.
  newsItems: [
    { date: "Dec 2026", html: 'Preprint on arXiv: <a href="https://arxiv.org/abs/2612.24764">Reducing Photonic Accelerator Reprogramming by Aligning Consecutive Matrix Decompositions</a> (<a href="https://arxiv.org/pdf/2612.24764">PDF</a>, <a href="https://doi.org/10.48550/arXiv.2612.24764">DOI</a>).' },
    { date: "Dec 2026", html: '<a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7788838">Faces of Diplomacy</a>, the Seeing Diplomacy corpus of filmed U.S. presidential meetings (with Cantay Caliskan), is on SSRN.' },
    { date: "Dec 2026", html: 'Selected (1 of 3 students) for the Spring 2027 GWU capstone with the International Monetary Fund (<a href="p/project-imf-geopulse.html">IMF GeoPulse</a>), measuring economic exposure to conflict at 1 km resolution.' },
    { date: "Dec 2026", html: 'Published GWU DataPol Club\'s first crisis analysis: <a href="p/datapol-france.html">France protests vs. May 1968</a>.' },
    { date: "Nov 2026", html: 'Released the <a href="p/paper-signalos.html">SignalOS working paper</a> and interactive Polymarket benchmark.' },
    { date: "Oct 2026", html: '<a href="p/paper-permission-history.html">Learning to Act on Permission History</a> submitted to ACL Rolling Review.' }
  ],

  person: {
    name: "Ilgaz Kuscu",
    goesBy: "John",
    headline: "MS Data Science, The George Washington University",
    headline2: "BS Physics, LMU Munich | CERN ATLAS Open Data",
    // Home page bio: paragraphs before and after the research interests. html allowed.
    bio: [
      "I am an MS <a href=\"https://datasci.columbian.gwu.edu/\">Data Science</a> student and Graduate Research Assistant in <a href=\"https://ece.engineering.gwu.edu/\">ECE</a> at George Washington University. I hold a Physics BS from <a href=\"https://www.physik.lmu.de/en/\">LMU Munich</a>, where I reconstructed Higgs bosons on <a href=\"https://opendata.atlas.cern/\">CERN ATLAS Open Data</a>.",
      "<strong>In pursuit of ground truth, my research spans political crises, market prices, and AI.</strong>",
      "With Prof. <a href=\"https://physics.columbian.gwu.edu/neil-johnson\">Neil F. Johnson</a>, I study <a href=\"p/paper-power-laws.html\">9,453 UCDP Israel-Palestine conflict events</a>, showing that whether 2023-2025 violence appears more or less severe shifts with the minimum death count included.",
      "I built a 4,200+-video archive of 1,750 world leaders with Prof. <a href=\"https://www.hajim.rochester.edu/dsc/people/faculty/caliskan-cantay/index.html\">Cantay Caliskan</a> for <a href=\"p/paper-seeing-diplomacy.html\">Seeing Diplomacy</a> (SPSA 2027), testing what leaders' on-camera behavior reveals beyond transcripts.",
      "I built a political news-reading system (<a href=\"p/paper-signalos.html\">SignalOS</a>), introducing a hazard-rate approach that outperformed live Polymarket traders.",
      "On <a href=\"p/paper-meshalign.html\">MeshAlign</a> (<a href=\"https://arxiv.org/abs/2612.24764\">arXiv:2612.24764</a>) with Profs. <a href=\"https://ece.engineering.gwu.edu/guru-prasadh-v-venkataramani\">Guru Venkataramani</a> and <a href=\"https://ece.engineering.gwu.edu/suresh-subramaniam\">Suresh Subramaniam</a>, we cut optical AI chip reprogramming time and energy by 78% in simulations.",
      "On <a href=\"p/paper-permission-history.html\">permission history</a>, LLM agents often followed the latest message, not the updated rules (ACL).",
      "<span class=\"fo-phd\">Applying to Fall 2027 PhD programs to study complex systems through physics and computation.</span>"
    ],
    bioEnd: [
      'Contact: <a href="mailto:ilgazkuscu@gmail.com">ilgazkuscu@gmail.com</a> · <a href="files/Ilgaz_Kuscu_CV.pdf" data-cv>CV</a>'
    ],
    // About block on the CV page.
    aboutLines: [
      "I am from Turkey, studied physics in Germany (BS, LMU Munich), and now live in Washington, DC. I follow politics in North America, Europe and the Middle East. I speak Turkish, English, German, and now Spanish.",
      "Outside work: piano, chess, golf and strength training. I am a regular at Station DC and Data2DC."
    ],
    mission: "I study political behavior that official records miss: what leaders do on camera, how the tail of violence shifts during a war, and how much the news reveals before an event.",
    affiliation: "MS Data Science, The George Washington University",
    heroLines: ["MS Data Science, The George Washington University · BS Physics, LMU Munich", "Founder, GWU DataPol Club"],
    heroWith: "Research with Neil F. Johnson (GWU), Cantay Caliskan (Rochester), Guru Venkataramani and Suresh Subramaniam (GWU ECE)",
    phdPlan: "Crises, conflict and diplomacy: I want to explain them with math. I measure how a crisis starts, how it grows and how it changes what people do, using data anyone can observe: conflict events from the Uppsala Conflict Data Program (UCDP), videos of leaders' meetings, dated news reports and prediction-market prices.",
    location: "Washington, DC",
    interests: ["Computational social science", "Conflict and complex systems", "Multimodal machine learning", "Political event forecasting"],
    email: "ilgazkuscu@gmail.com",
    photo: { webp: "img/ilgaz-hero.webp", jpg: "img/ilgaz-hero.jpg" },
    links: {
      github: "https://github.com/ilgazkuscu",
      linkedin: "https://www.linkedin.com/in/ilgazkuscu",
      orcid: "https://orcid.org/0009-0006-0860-7327",
      scholar: "https://scholar.google.com/citations?user=_D7Qv_4AAAAJ",
      semanticscholar: "https://www.semanticscholar.org/author/Ilgaz-Kuscu/2597953946",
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
    "Measure how leaders behave on camera, how violence is distributed, and how much the news reveals before political events.",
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
      category: "Computational Social Science",
      status: "In progress", period: "Jan 2026 - present",
      collaborators: "Independent",
      summary: "An auditable hazard model that turns dated news reports into probabilities for political events, evaluated against prediction-market prices.",
      metrics: [{ v: "0.073", l: "mean Brier score on eight U.S.-Iran deadlines, vs 0.072 for the market benchmark" }],
      question: "How much forecastable information do news reports carry about a discrete political event, and can a model whose every change traces to a dated report match a market benchmark?",
      method: "Fixed phrase rules classify each report. A weight for source confidence, recency and redundancy enters the daily hazard of the event, which gives a probability for every deadline. A no-news ablation isolates the contribution of news.",
      data: "47 news records from 15 outlets and end-of-day prices for eight Polymarket deadline contracts, March to May 2026.",
      contribution: "Sole author: model specification, data collection, replay and evaluation.",
      results: "Mean Brier score 0.073 against the market's 0.072 on eight deadlines; better on the six NO deadlines, worse on the two YES. The no-news ablation scores 0.074, so the advantage comes from the hazard prior.",
      limitations: "One event, evaluated in a retrospective replay. A prospective test with forecasts frozen before resolution on new events comes next.",
      reproducibility: "The replay stores every weight factor with its report, so each daily forecast decomposes into contributions from dated reports.",
      implications: "An instrument for measuring the information content of news about political events, and a transparent baseline for forecasting research.",
      stack: ["TypeScript", "Hazard models", "Rule-based text classification", "Brier scoring"]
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
        { type: "title", kicker: "Preprint: arXiv:2612.24764", title: "PACT", sub: "Optical-domain computing: how much precision does signal processing need?", note: "With Profs. Guru Venkataramani and Suresh Subramaniam, GWU Electrical and Computer Engineering" },
        { type: "text", kicker: "The question", title: "Linear algebra is the bottleneck", body: "MIMO wireless processing is dominated by linear algebra that costs energy and time. The group works on computing in the optical domain. The question here: how much numerical precision does the algorithm really need?" },
        { type: "steps", kicker: "The approach", title: "Strip the algorithm down", steps: [{ h: "Start", t: "A MIMO algorithm in 64-bit arithmetic" }, { h: "Reduce", t: "Move the arithmetic to 8-bit" }, { h: "Simplify", t: "Rework the singular value decomposition step" }, { h: "Measure", t: "Energy and latency against the 64-bit version" }] },
        { type: "stats", kicker: "Preliminary result", title: "Less energy, less waiting", stats: [{ v: "78%", l: "less execution time and photonic energy, 16 drivers" }, { v: "8-bit", l: "down from 64-bit" }] },
        { type: "text", kicker: "Where it stands", title: "Preliminary, not yet published", body: "The accuracy cost of 8-bit arithmetic is still being characterized across workloads. I joined the group as a Graduate Research Assistant in October 2026." }
      ],
      title: "PACT, Optical-Domain Computing",
      category: "Physics and Computing",
      status: "Preprint", period: "Oct 2026 - present",
      collaborators: "Profs. Guru Venkataramani and Suresh Subramaniam, GWU ECE",
      summary: "Aligning consecutive matrix decompositions to cut reprogramming latency and energy in MZI photonic accelerators.",
      metrics: [{ v: "4.46x", l: "speedup and 77.8% less photonic energy with 16 drivers, in simulation" }],
      question: "MIMO and radar processing update matrices frequently, so thermo-optic phase-shifter settling dominates photonic accelerator execution time.",
      method: "MeshAlign applies a closed-form transformation to align consecutive SVDs, reducing phase-shifter updates while preserving the target matrix to numerical precision without optical hardware changes.",
      data: "128 successive MIMO channel matrices generated from DeepMIMO, evaluated on Hewlett Packard Labs' BYOD simulator within SST.",
      contribution: "Graduate Research Assistant and co-author on MeshAlign (arXiv:2612.24764).",
      results: "Updates fall from 403 to 219 of 512 phase shifters per matrix and total phase change drops 90.8%. Speedups are 4.46x (16 drivers) and 1.55x (128 drivers); modeled photonic energy falls 77.8% and 36.0% (DOI: 10.48550/arXiv.2612.24764).",
      limitations: "Evaluated in simulation on DeepMIMO channel sequences.",
      reproducibility: "Preprint available at https://arxiv.org/abs/2612.24764.",
      implications: "Software-level decomposition alignment cuts photonic reconfiguration overhead without modifying the optical mesh.",
      stack: ["Python", "Numerical linear algebra", "SST", "BYOD", "DeepMIMO"]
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
      summary: "GWU capstone with the IMF on economic exposure to conflict, planned for Spring 2027. One of 3 students selected.",
      metrics: [],
      question: "IMF GeoPulse is a GWU Data Science capstone with the International Monetary Fund, planned for January to May 2027. The task is to estimate economic exposure to conflict by matching conflict events to 1 km grid cells. I was selected as one of three students. The project has not started.",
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
    { name: "DataPol Club", tag: "Founder", text: "Founded DataPol Club in 2026 to bring data science, international relations and history students at GWU together on ongoing crises. Its first published analysis asks whether the 2026 protests in France will become another May 1968.", link: ["See our analysis: France protests", "p/datapol-france.html"] },
    { name: "GW Finance Club", tag: "Member", text: "Advised the president on projects with the IMF and World Bank Group." },
    { name: "Outside work", tag: "", text: "Piano, chess, golf and strength training." }
  ],
  interests: [
    { name: "Conflict and Complex Systems", text: "When does a war change character, and can the data show it? I measure how violence is distributed during a war with power laws and Markov chains, using statistical methods from particle physics at CERN." },
    { name: "Political Behavior from Data", text: "What do leaders do on camera, and how much does the news reveal before a political event? I measure both with computer vision and hazard models." },
    { name: "Numerical Linear Algebra", text: "How cheaply can chips that compute with light be reprogrammed? I design simpler matrix algorithms for these photonic accelerators." }
  ],
  research: {
    lead: "I study political behavior that official records miss: what leaders do on camera, how the tail of violence shifts during a war, and how much the news reveals before an event. Each project builds a measurement, tests it against an independent benchmark, and reports where it fails.",
    threads: [
      { title: "Faces, not statements", text: "What leaders do on camera when the communiqué says something else, and how the tail of violence moves during a war. Read from 3,500 meeting videos, conflict event logs and evacuation maps.", href: "#section-papers", cta: "Papers" },
      { title: "News as evidence", text: "An auditable hazard model that traces each forecast change to a dated report, discounts repeated coverage, and is evaluated against market prices.", href: "p/paper-signalos.html", cta: "Paper" },
      { title: "Light, rewired", text: "Light multiplies matrices fast; reprogramming the chip is what costs. MeshAlign aligns consecutive matrix decompositions and skips redundant reconfigurations, which makes execution 4.46x faster with 16 drivers.", href: "p/paper-meshalign.html", cta: "MeshAlign" }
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
  paperOrder: ["seeing-diplomacy", "emotional-displays", "faces-of-diplomacy", "pact", "signalos", null, "conflict-power-laws"],
  portfolioOrder: ["atlas", "portwatch", "imf-geopulse", "oasis", "gdp-nowcast"],

  publications: [
    {
      kind: "Working paper",
      authors: ["Ilgaz Kuscu"],
      title: "SignalOS: An Auditable News-Driven Hazard Model for Political Event Forecasting, Evaluated Against a Prediction Market",
      venue: "", date: "Dec 2026",
      tag: "Interactive figure", tagHref: "#so-fig", status: "Working paper", links: [["PDF", "files/Kuscu_2026_SignalOS_working_paper.pdf"], ["Code", "https://github.com/ilgazkuscu/SignalOS"]], thumb: "signalos", venueLogo: "", cover: "img/logos/signalos.jpg",
      line: "A transparent hazard model that traces every forecast change to a dated news report, evaluated against market prices on eight U.S.-Iran deadlines.",
      abstract: "",
      project: "signalos"
    },
    {
      kind: "Conference paper",
      authors: ["Cantay Caliskan", "Ilgaz Kuscu"],
      title: "Seeing Diplomacy: Measuring American Presidential Behavior in 3,500 Bilateral Meeting Videos",
      venue: "Southern Political Science Association (SPSA) Annual Meeting", date: "2027",
      status: "Accepted for presentation", links: [], thumb: "seeing-diplomacy", venueLogo: "img/logos/spsa.png", cover: "img/papers/sd-reagan-hussein.jpg",
      line: "A computer-vision dataset built from these meetings, with 35,000+ reference photos of 1,750 world leaders.",
      abstract: "Treats presidential diplomatic video as behavioral data. A multimodal framework combining face recognition, facial emotion analysis, speech transcription and multimodal LLMs measures affect, distance, body language, hierarchy and signals of cooperation and tension, and tests whether they track the state of bilateral relations beyond what leaders say.",
      project: "seeing-diplomacy"
    },
    {
      kind: "Research paper",
      authors: ["Cantay Caliskan", "Ilgaz Kuscu"],
      title: "Emotional Displays and Bilateral Relations: Evidence from 920 Filmed Meetings of American Presidents",
      venue: "SSRN 7798638", date: "2026",
      doi: "10.2139/ssrn.7798638",
      status: "Preprint", badge: "SSRN", noPage: true,
      links: [["SSRN", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7798638"], ["DOI", "https://doi.org/10.2139/ssrn.7798638"]],
      line: "", abstract: "",
      project: "emotional-displays"
    },
    {
      kind: "Research paper",
      authors: ["Cantay Caliskan", "Ilgaz Kuscu"],
      title: "Faces of Diplomacy: A Corpus of Filmed Meetings between American Presidents and Foreign Leaders",
      venue: "SSRN 7788838", date: "2026",
      doi: "10.2139/ssrn.7788838",
      status: "Preprint", badge: "SSRN", noPage: true,
      links: [["SSRN", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7788838"], ["DOI", "https://doi.org/10.2139/ssrn.7788838"]],
      line: "", abstract: "",
      project: "faces-of-diplomacy"
    },
    {
      kind: "Submitted manuscript",
      authors: ["Melik Ozolcer", "Ilgaz Kuscu", "Sang Won Bae"],
      title: "Learning to Act on Permission History",
      venue: "ACL Rolling Review", date: "Oct 2026",
      status: "Under review", badge: "Under review", thumb: "permission-history", venueLogo: "img/logos/acl-arr.svg", cover: "img/papers/ph-cover.svg",
      line: "Teaching AI agents to remember which approvals still stand: act on approved work, skip what was withdrawn.",
      abstract: "",
      project: null
    },
    {
      kind: "Research paper",
      authors: ["Ali Suvizi", "Srinija Ramichetty", "Ege Dogan", "Ilgaz Kuscu", "Suresh Subramaniam", "Guru Venkataramani"],
      title: "Reducing Photonic Accelerator Reprogramming by Aligning Consecutive Matrix Decompositions",
      venue: "arXiv:2612.24764 [cs.AR]", date: "15 Dec 2026",
      doi: "10.48550/arXiv.2612.24764", arxivId: "2612.24764",
      status: "Preprint", badge: "arXiv",
      links: [
        ["arXiv", "https://arxiv.org/abs/2612.24764"],
        ["PDF", "https://arxiv.org/pdf/2612.24764"],
        ["HTML", "https://arxiv.org/html/2612.24764v1"],
        ["DOI", "https://doi.org/10.48550/arXiv.2612.24764"]
      ],
      thumb: "pact", venueLogo: "", cover: "img/papers/polytropos-cover.jpg", coverPos: "center 55%",
      line: "MeshAlign aligns consecutive matrix decompositions so a photonic accelerator needs fewer phase-shifter updates between matrices.",
      abstract: "",
      project: "pact"
    },
    {
      kind: "Working paper",
      authors: ["Ilgaz Kuscu", "Neil F. Johnson"],
      title: "Event-Size Power Laws and Phase Shifts in Israel-Palestine Conflict",
      venue: "", date: "",
      status: "In preparation", badge: "In prep", thumb: "conflict-power-laws", venueLogo: "", cover: "img/papers/pl-cover.png",
      line: "Power-law exponents for fatalities per event in 9,453 UCDP events, fit by discrete maximum likelihood. The 2023 to 2025 shift depends on the cutoff, and the paper reports both.",
      abstract: "Estimates how the power-law exponent of conflict event sizes changes by period, using UCDP GED.",
      project: "conflict-power-laws"
    }
  ],

  experience: [
    { when: "Oct 2026 - present", role: "Conflict Dynamics Researcher", org: "GWU Physics (with Prof. Neil F. Johnson)", text: "Built a pipeline for 9,453 UCDP Israel-Palestine events, matched 18 Gaza restriction maps, and estimated discrete-MLE power-law exponents and de Bruijn Markov dynamics.", project: "conflict-power-laws" },
    { when: "Oct 2026 - present", role: "Graduate Research Assistant", org: "GWU Electrical and Computer Engineering", text: "Optical-domain computing with Profs. Guru Venkataramani and Suresh Subramaniam. In simulations with 16 drivers, MeshAlign cut execution time by 77.6% and photonic energy use by 77.8% relative to canonical SVD (arXiv:2612.24764).", project: "pact" },
    { when: "Jun 2026 - present", role: "Research Assistant (remote)", org: "University of Rochester", text: "With Prof. Cantay Caliskan. Built the 4,200+ video archive and computer vision pipelines for Seeing Diplomacy, accepted at SPSA 2027.", project: "seeing-diplomacy" },
    { when: "Jan 2026 - present", role: "Independent researcher, SignalOS", org: "Independent", text: "Built an auditable news-driven hazard model backtested against Polymarket across eight U.S.-Iran contracts (Brier 0.073 vs 0.072). Working paper, December 2026.", project: "signalos" },
    { when: "Jan - May 2027 (planned)", role: "Capstone Researcher, Economic Exposure to Conflict", org: "GWU & International Monetary Fund (IMF GeoPulse)", text: "Selected as one of three students to estimate economic exposure to conflict by matching events to 1 km grid cells.", project: "imf-geopulse" },
    { when: "Apr 2024 - Nov 2024", role: "Research Assistant", org: "LMU Munich, ATLAS Open Data (CERN)", text: "Rebuilt the 2015-2016 Higgs diphoton analysis: up to 20× faster processing, about 50% more usable data.", project: "atlas" }
  ],

  education: [
    { when: "Expected May 2027", degree: "MS Data Science (GPA 3.88/4.0)", org: "The George Washington University", logo: "", text: "Coursework: Algorithm Design, Machine Learning, Data Mining, Network Data Science. Financial Advisor, GWU Data Science Association. Founder, DataPol Club." },
    { when: "Completed Nov 2024", degree: "BS Physics", org: "Ludwig Maximilian University of Munich", logo: "", text: "Coursework: Real Analysis, Deep Learning, Philosophy, Advanced Python. Research on ATLAS Open Data (CERN): rebuilt the Higgs diphoton analysis." }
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
 "signalos": {
  "background": {"paras": ["Political forecasting has three traditions. Event-history models estimate how the chance of an event changes with time and conditions (Box-Steffensmeier and Jones 2004). Event data and early-warning systems turn news text into signals of conflict (Schrodt 2012; Mueller and Rauh 2018). Forecasting tournaments show that forecasters who update often and in small steps beat most experts (Mellers et al. 2014).", "Prediction markets give a fourth benchmark: prices that pool what traders know (Wolfers and Zitzewitz 2004). Ward, Greenhill and Bakke (2010) argued that conflict models should be judged by how well they predict out of sample, not by statistical significance.", "SignalOS combines the first two traditions and tests the result against the fourth. It asks whether a model whose every change traces to a dated report can be compared with market prices, and where the two disagree."], "refs": [["Box-Steffensmeier and Jones 2004", "Janet M. Box-Steffensmeier, Bradford S. Jones. Event History Modeling: A Guide for Social Scientists. Cambridge University Press, 2004."], ["Wolfers and Zitzewitz 2004", "Justin Wolfers, Eric Zitzewitz. Prediction markets. Journal of Economic Perspectives, 18(2), 2004."], ["Ward et al. 2010", "Michael D. Ward, Brian D. Greenhill, Kristin M. Bakke. The perils of policy by p-value: Predicting civil conflicts. Journal of Peace Research, 47(4), 2010."], ["Schrodt 2012", "Philip A. Schrodt. Precedents, progress, and prospects in political event data. International Interactions, 38(4), 2012."], ["Mellers et al. 2014", "Barbara Mellers et al. Psychological strategies for winning a geopolitical forecasting tournament. Psychological Science, 25(5), 2014."], ["Mueller and Rauh 2018", "Hannes Mueller, Christopher Rauh. Reading between the lines: Prediction of political violence using newspaper text. American Political Science Review, 112(2), 2018."]]},
  "pid": "signalos",
  "pdf": "files/Kuscu_2026_SignalOS_working_paper.pdf",
  "template": "signalos-preprint",
  "license": "Working paper, December 2026. Not peer reviewed.",
  "aff": [
   [
    "Ilgaz Kuscu",
    "The George Washington University"
   ]
  ],
  "abstract": "SignalOS is a forecasting model that turns dated news reports into the daily probability that a political event happens before a deadline, and records which report moved each probability and by how much. We compare it with Polymarket, a prediction market: traders buy contracts that pay out if the event happens, so a contract price reads as the market’s probability. The test event is the announcement of an end to U.S. military operations against Iran, traded as eight contracts with deadlines from 31 March to 30 June 2026 (`195` contract-days, 18 March to 1 May 2026). Accuracy is measured with the Brier score, the mean squared gap between a forecast and the outcome, where `0` is perfect. SignalOS and the market score nearly the same, `0.073` and `0.072`. SignalOS is more accurate on the six deadlines that passed without the event, for example `0.068` against `0.152` on the April 30 contract, and less accurate on the two that saw it. The same model run with all news removed scores `0.074`, so news adds about `0.001`, and the advantage on the first six deadlines comes from the model’s time structure. The test replays one event after the outcome was known. We offer SignalOS as a transparent baseline and as an instrument for measuring how much forecastable information news carries about political events.",
  "keywords": "event forecasting, hazard models, news text, prediction markets, Brier score, U.S.-Iran relations",
  "code": "https://github.com/ilgazkuscu/SignalOS",
  "rows": [
   [
    "March 31",
    "NO",
    15,
    0.011,
    0.005,
    0.005
   ],
   [
    "April 7",
    "NO",
    16,
    0.024,
    0.006,
    0.006
   ],
   [
    "April 15",
    "NO",
    28,
    0.057,
    0.024,
    0.025
   ],
   [
    "April 21",
    "NO",
    15,
    0.034,
    0.005,
    0.005
   ],
   [
    "April 24",
    "NO",
    5,
    0,
    0,
    0
   ],
   [
    "April 30",
    "NO",
    45,
    0.152,
    0.068,
    0.068
   ],
   [
    "May 31",
    "YES",
    26,
    0.215,
    0.323,
    0.326
   ],
   [
    "June 30",
    "YES",
    45,
    0.081,
    0.155,
    0.156
   ]
  ],
  "mean": [
   0.072,
   0.073,
   0.074
  ],
  "checks": [
   [
    "Weight profiles",
    "The conservative, balanced and opportunistic profiles score `0.070` to `0.078` on all eight deadlines, so the result does not depend on one profile."
   ],
   [
    "Out-of-sample forecast",
    "The replay ran after the outcomes were known. The one forecast frozen in advance, from an earlier prototype on 13 April 2026, scored `0.600` against the market's `0.068` on five deadlines."
   ],
   [
    "Dependence",
    "The eight deadlines belong to one event and move together, so the `195` contract-days are not independent observations. No confidence intervals are reported."
   ]
  ],
  "refs": [
   "Janet M. Box-Steffensmeier and Bradford S. Jones. <i>Event History Modeling: A Guide for Social Scientists</i>. Cambridge University Press, 2004.",
   "Glenn W. Brier. Verification of forecasts expressed in terms of probability. <i>Monthly Weather Review</i>, 78(1):1&ndash;3, 1950.",
   "Barbara Mellers, Lyle Ungar, Jonathan Baron, et al. Psychological strategies for winning a geopolitical forecasting tournament. <i>Psychological Science</i>, 25(5):1106&ndash;1115, 2014.",
   "Philip A. Schrodt. Precedents, progress, and prospects in political event data. <i>International Interactions</i>, 38(4):546&ndash;569, 2012.",
   "Michael D. Ward, Brian D. Greenhill, and Kristin M. Bakke. The perils of policy by p-value: Predicting civil conflicts. <i>Journal of Peace Research</i>, 47(4):363&ndash;375, 2010.",
   "Justin Wolfers and Eric Zitzewitz. Prediction markets. <i>Journal of Economic Perspectives</i>, 18(2):107&ndash;126, 2004."
  ]
 },
 "seeing-diplomacy": {
  "background": {"paras": ["Personal diplomacy is the claim that face-to-face meetings change what states do. Holmes (2018) argues that meetings let leaders read each other's intentions in ways that written exchanges cannot. Wong (2016) shows how leaders use emotional displays in meetings to signal what they intend.", "Political science now measures nonverbal behavior at scale. Joo, Bucy and Seidel (2019) coded politicians' televised displays with computer vision. Boussalis and coauthors (2021) measured candidates' facial emotion in debates and linked it to voter reactions. Torres and Cantú (2022) set out how image models can serve as measurement tools in social science.", "Seeing Diplomacy brings these tools to bilateral meetings, the setting the personal-diplomacy literature theorizes but rarely measures."], "refs": [["Wong 2016", "Seanon S. Wong. Emotions and the communication of intentions in face-to-face diplomacy. European Journal of International Relations, 22(1), 2016."], ["Holmes 2018", "Marcus Holmes. Face-to-Face Diplomacy: Social Neuroscience and International Relations. Cambridge University Press, 2018."], ["Joo et al. 2019", "Jungseock Joo, Erik P. Bucy, Claudia Seidel. Automated coding of televised leader displays: Detecting nonverbal political behavior with computer vision and deep learning. International Journal of Communication, 13, 2019."], ["Boussalis et al. 2021", "Constantine Boussalis, Travis G. Coan, Mirya R. Holman, Stefan Müller. Gender, candidate emotional expression, and voter reactions during televised debates. American Political Science Review, 115(4), 2021."], ["Torres and Cantú 2022", "Michelle Torres, Francisco Cantú. Learning to see: Convolutional neural networks for the analysis of social science data. Political Analysis, 30(1), 2022."]]},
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
  "note": "Accepted for presentation at the SPSA 2027 Annual Meeting. Corpus paper on SSRN: Faces of Diplomacy."
 },
 "permission-history": {
  "background": {"paras": ["AI agents now act through tools: they search, send messages and edit files for a user (Yao et al. 2023). Work on agent safety tests whether an agent takes risky actions it should avoid (Ruan et al. 2024).", "Permission is more than a single yes or no. Privacy research treats an information flow as appropriate only within the norms of its context (Nissenbaum 2004). For an agent, that context includes time: a user can approve a task and later withdraw the approval. This project studies how agents track that history."], "refs": [["Nissenbaum 2004", "Helen Nissenbaum. Privacy as contextual integrity. Washington Law Review, 79(1), 2004."], ["Yao et al. 2023", "Shunyu Yao et al. ReAct: Synergizing reasoning and acting in language models. International Conference on Learning Representations (ICLR), 2023."], ["Ruan et al. 2024", "Yangjun Ruan et al. Identifying the risks of LM agents with an LM-emulated sandbox. International Conference on Learning Representations (ICLR), 2024."]]},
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
 "prisma": {
  "pid": "prisma",
  "aff": [["Ali Suvizi",""],["Ilgaz Kuscu",""],["Guru Venkataramani",""]],
  "absLabel": "Summary",
  "abstract": "A photonic chiplet architecture for AI workloads. Details will follow with the paper.",
  "key": [],
  "pdf": "",
  "note": "In preparation."
 },
 "pact": {
  "background": {"paras": ["Photonic processors compute a matrix product by sending light through a mesh of interferometers. Any unitary matrix can be built from such a mesh (Reck et al. 1994; Clements et al. 2016), and Shen et al. (2017) used one to run neural network computations.", "Phase shifters in the mesh set the matrix, so changing the matrix means retuning the hardware. Work on these accelerators therefore asks how to program them so that reconfiguration costs less. MeshAlign addresses that question."], "refs": [["Reck et al. 1994", "Michael Reck, Anton Zeilinger, Herbert J. Bernstein, Philip Bertani. Experimental realization of any discrete unitary operator. Physical Review Letters, 73(1), 1994."], ["Clements et al. 2016", "William R. Clements et al. Optimal design for universal multiport interferometers. Optica, 3(12), 2016."], ["Shen et al. 2017", "Yichen Shen et al. Deep learning with coherent nanophotonic circuits. Nature Photonics, 11, 2017."]]},
  "pid": "meshalign",
  "date": "2026/12/15",
  "arxivId": "2612.24764",
  "doi": "10.48550/arXiv.2612.24764",
  "aff": [["Ali Suvizi",""],["Srinija Ramichetty",""],["Ege Dogan",""],["Ilgaz Kuscu","The George Washington University"],["Suresh Subramaniam","The George Washington University"],["Guru Venkataramani","The George Washington University"]],
  "licenseHtml": "Preprint &middot; Hardware Architecture (cs.AR) &middot; Submitted 15 Dec 2026 &middot; <a href=\"https://arxiv.org/abs/2612.24764\">arXiv:2612.24764</a> &middot; DOI: <a href=\"https://doi.org/10.48550/arXiv.2612.24764\">10.48550/arXiv.2612.24764</a>",
  "absLabel": "Abstract",
  "abstract": "Photonic accelerators can perform a matrix-vector multiplication (MVM) in nanoseconds using a mesh of Mach-Zehnder interferometers (MZIs). However, in wireless multiple-input multiple-output (MIMO) and radar processing, matrices change frequently, requiring repeated mesh reconfiguration. Programming a new matrix may involve updating hundreds of thermo-optic phase shifters through a limited number of electrical drivers. With each phase shifter taking microseconds to settle, reconfiguration can dominate execution time. We observe that when singular values repeat, equivalent decompositions of the same matrix can produce different phase-shifter settings. Selecting each decomposition independently can therefore cause substantial reprogramming even when consecutive matrices differ only slightly. We present MeshAlign, a compilation algorithm that uses a closed-form transformation to align consecutive singular value decompositions (SVDs), reducing both the number and magnitude of phase-shifter updates while preserving the target matrix to numerical precision without modifying the optical hardware. We evaluate MeshAlign using an extension of Hewlett Packard Labs' BYOD simulator within the Structural Simulation Toolkit (SST), processing 128 successive MIMO channel matrices generated from DeepMIMO. Compared with canonical SVD, which selects each decomposition independently using a fixed convention, MeshAlign reduces the average number of phase shifters updated per matrix from 403 to 219 out of 512 and the total phase change by 90.8%. With 16 and 128 programming drivers, MeshAlign achieves execution speedups of 4.46x and 1.55x and reduces modeled photonic-side energy by 77.8% and 36.0%, respectively.",
  "extraLinks": [
   ["TeX Source", "https://arxiv.org/src/2612.24764"],
   ["Audio Summary", "https://arxiv.org/audio/2612.24764"],
   ["Cite", "#cite"]
  ],
  "fig": "pact",
  "figCap": "Schematic of an optical computing element: one input beam split into several outputs.",
  "key": [],
  "cite": {
   "title": "Citation and indexing",
   "rows": [
    ["Version", [["v1", "https://arxiv.org/abs/2612.24764v1"]]],
    ["Indexing", [["Google Scholar", "https://scholar.google.com/scholar_lookup?arxiv_id=2612.24764"], ["Semantic Scholar", "https://api.semanticscholar.org/arXiv:2612.24764"], ["SciX", "https://scixplorer.org/abs/arXiv:2612.24764"]]],
    ["License", [["Non-exclusive distribute 1.0", "https://arxiv.org/licenses/nonexclusive-distrib/1.0/"]]]
   ],
   "bibtex": "@misc{suvizi2026meshalign,\n  author        = {Ali Suvizi and Srinija Ramichetty and Ege Dogan and Ilgaz Kuscu and Suresh Subramaniam and Guru Venkataramani},\n  title         = {Reducing Photonic Accelerator Reprogramming by Aligning Consecutive Matrix Decompositions},\n  year          = {2026},\n  month         = {Dec},\n  eprint        = {2612.24764},\n  archivePrefix = {arXiv},\n  primaryClass  = {cs.AR},\n  doi           = {10.48550/arXiv.2612.24764},\n  url           = {https://arxiv.org/abs/2612.24764}\n}"
  },
  "pdf": "https://arxiv.org/pdf/2612.24764",
  "note": "Preprint, arXiv:2612.24764, 15 Dec 2026."
 },
 "conflict-power-laws": {
  "background": {"paras": ["Wars and attacks have heavy tails: a few events cause most of the deaths. Richardson (1948) found that the number of wars falls as a power of their death toll. Clauset, Young and Gleditsch (2007) found the same law for terrorist attacks.", "Two explanations compete. Cederman (2003) models war sizes as self-organized criticality, where tension builds across the state system and is released in events of every size. Johnson and coauthors model a single conflict, in which armed groups keep merging and splitting; their fusion-fission model predicts an exponent near 2.5 (Bohorquez et al. 2009). In both, the exponent says something about how violence is organized, so a change in the exponent points to a change in the groups or in the constraints on them.", "Bargaining theory treats war as a failure to agree, driven by private information and commitment problems (Fearon 1995). This paper asks whether shifts in the tail of event sizes line up with changes in the conditions of the conflict, such as the restrictions on Gaza that it maps."], "refs": [["Richardson 1948", "Lewis F. Richardson. Variation of the frequency of fatal quarrels with magnitude. Journal of the American Statistical Association, 43(244), 1948."], ["Fearon 1995", "James D. Fearon. Rationalist explanations for war. International Organization, 49(3), 1995."], ["Cederman 2003", "Lars-Erik Cederman. Modeling the size of wars: From billiard balls to sandpiles. American Political Science Review, 97(1), 2003."], ["Clauset et al. 2007", "Aaron Clauset, Maxwell Young, Kristian S. Gleditsch. On the frequency of severe terrorist events. Journal of Conflict Resolution, 51(1), 2007."], ["Bohorquez et al. 2009", "Juan C. Bohorquez, Sean Gourley, Alexander R. Dixon, Michael Spagat, Neil F. Johnson. Common ecology quantifies human insurgency. Nature, 462, 2009."]]},
  "pid": "power-laws",
  "template": "power-laws-preview",
  "badge": "Working paper, in preparation.",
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
  "abstract": "We examine how event-size fatality distributions in the Israel-Palestine conflict shift over time and co-vary with Gaza spatial restrictions, evaluating patterns against Neil F. Johnson's fusion-fission model of insurgency. Using `9,453` UCDP GED v26.1 events from `2001-08-09` to `2025-12-30` (`7,510` events after `2023-10-07` and `7,048` in the Gaza Strip) paired with `18` Gaza restriction maps, we estimate exponents by Hurwitz-zeta maximum likelihood with Clauset-Shalizi-Newman threshold selection, no-look-ahead trailing `91`-day windows (`797` days), and De Bruijn `B(2, 3)` sign-transition graphs. Between `2023-10-07` to `2024-06-30` (`2,633` events) and `2024-07-01` to `2025-12-30` (`4,877` events), the threshold drops from `x_min = 22` (`alpha = 2.95`, `SE = 0.13`, `n_tail = 218`, `GOF p = 0.65`) to `x_min = 8` (`alpha = 2.77`, `SE = 0.07`, `n_tail = 724`, `GOF p < 0.01`, truncation cap `s_c = 52.62`), while on a shared threshold `x_min = 8` the slope increases from `2.31` to `2.77` (`LR = 33.91`, `p < 0.01`), a shift consistent with Neil F. Johnson's fusion-fission dynamics rather than proof of mechanism. Across `94` combat weeks, Gaza open area `A_open` correlates with `alpha` at `r = -0.62` (`N_eff = 13.00`, `p = 0.02`), and across `15` combat maps at `r = -0.56` (`p = 0.03`), whereas including ceasefire reopenings reduces the association to `r = -0.23` across `115` weeks (`p = 0.33`) and `r = -0.32` across `18` maps (`p = 0.20`). On `B(2, 3)` graphs of `Delta alpha` sign histories, non-overlapping weekly bins (`92` transitions) persist in `36.96%` of steps (`H = 0.85` bits), whereas overlapping trailing `91`-day daily windows (`746` transitions) persist in `56.70%` of steps (`H = 0.96` bits). All spatial-tail associations reported here are observational correlations, not causal estimates.",
  "staticFigs": [
   [
    "img/papers/pl-ccdf.svg",
    "Figure 1: Event-size CCDF on log-log axes for early and late periods",
    "Event-size distribution `P(S >= s)` on log-log axes with Hurwitz-zeta power-law fits from `x_min = 22` (`alpha = 2.95`, `n_tail = 218`) for `2,633` events from `2023-10-07` to `2024-06-30` and from `x_min = 8` (`alpha = 2.77`, `n_tail = 724`) for `4,877` events from `2024-07-01` to `2025-12-30`, where vertical height gives the share of events at or above fatality count `s`."
   ],
   [
    "img/papers/pl-alpha-time.svg",
    "Figure 2: Rolling 91-day Gaza exponent alpha(t) with 95% confidence bands",
    "Rolling `91`-day Gaza exponent `alpha(t)` at `x_min = 5` with `95%` confidence bands across `797` days from `2023-10-27` to `2025-12-31` (`7,048` Gaza events, using only past and present events at each date), where values above the `2.50` line indicate decay rates above the fusion-fission benchmark."
   ]
  ],
  "fig3": [
   "img/papers/pl-maps-alpha.svg",
   "Figure 3: Gaza open area versus 91-day Gaza exponent across 18 maps",
   "Gaza restriction-complement area `A_open` (`km^2`, WGS 84 ellipsoid) plotted against `91`-day Gaza `alpha` (`x_min = 5`) across `18` maps from `2023-10-07` to `2025-12-31`, where the lines show the slope across `15` combat maps (`r = -0.56`; `r = -0.62` across `94` combat weeks) and all `18` maps including `3` truce and ceasefire stages (`r = -0.32`)."
  ],
  "pdf": "",
  "note": "Working Paper (with Prof. Neil F. Johnson, George Washington University)."
 }
};

window.SITE.chapters = ["Motivation", "Method", "Result", "Open questions"];
window.SITE.decks = {
  "seeing-diplomacy": {
    cite: "Caliskan and Kuscu, SPSA 2027",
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
    cite: "Kuscu and Johnson, in preparation",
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
    cite: "Kuscu, SignalOS working paper, December 2026",
    cover: { title: "SignalOS ties Polymarket across eight U.S.-Iran deadlines", text: "SignalOS is an auditable hazard model that turns dated news reports into probabilities for political events.", meta: "Ilgaz Kuscu, working paper, December 2026." },
    slides: [
      { ch: "Motivation", title: "Outlets that echo one source are not independent evidence", bullets: ["Restricted media often repeat one state-aligned signal", "Counting each copy inflates confidence in one view", "So reports are weighted by how dependent their sources are"] },
      { ch: "Method", title: "Fixed rules turn each report into a weight on a hazard rate", bullets: ["Phrase rules classify each report, so every move has a reason", "Weight falls with age and with repeats of one story", "The hazard rate gives a probability for every deadline"] },
      { ch: "Result", title: "Better on NO deadlines, worse on YES, even overall", bullets: ["April 30: 0.068 against the market's 0.152", "All eight deadlines: 0.073 against 0.072", "No-news version: 0.074, so the edge is the prior"], tex: "\\mathrm{BS} = \\frac{1}{N}\\sum_{i=1}^{N}(p_i - o_i)^2", look: "Brier score: mean squared error of forecast $p_i$ against outcome $o_i \\in \\{0,1\\}$; lower is better." },
      { ch: "Open questions", title: "One escalation is one test, so generalization is open", bullets: ["Testing the same model on new geopolitical events", "Forecasts frozen before resolution, scored prospectively"], link: { label: "Working paper", href: "paper-signalos.html" }, link2: { label: "Code", href: "https://github.com/ilgazkuscu/SignalOS" } }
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
    cite: "Suvizi et al., arXiv:2612.24764 · DOI: 10.48550/arXiv.2612.24764",
    cover: { title: "MeshAlign runs 4.46x faster than canonical SVD with 16 drivers", text: "MeshAlign aligns consecutive matrix decompositions to cut phase-shifter reprogramming in MZI photonic accelerators.", meta: "Ali Suvizi, Srinija Ramichetty, Ege Dogan, Ilgaz Kuscu, Suresh Subramaniam and Guru Venkataramani. Reducing Photonic Accelerator Reprogramming by Aligning Consecutive Matrix Decompositions. arXiv:2612.24764 [cs.AR], 15 Dec 2026. DOI: 10.48550/arXiv.2612.24764." },
    slides: [
      { ch: "Motivation", title: "Thermo-optic settling dominates when matrices change frequently", bullets: ["MZI meshes run MVM in nanoseconds, but phase shifters settle in microseconds", "Repeated singular values allow different phase settings for the same matrix", "Independent decompositions trigger needless reprogramming"] },
      { ch: "Method", title: "MeshAlign aligns consecutive SVDs in closed form", bullets: ["Transforms each decomposition toward the prior hardware state", "Preserves the target matrix to numerical precision", "Requires no optical hardware modifications"] },
      { ch: "Result", title: "4.46x faster and 77.8% less photonic energy with 16 drivers", bullets: ["BYOD in SST across 128 DeepMIMO channel matrices", "Updated phase shifters drop from 403 to 219 of 512, total phase change -90.8%", "With 128 drivers: 1.55x faster and 36.0% less photonic energy"] },
      { ch: "Open questions", title: "Preprint available on arXiv (cs.AR)", bullets: ["Submitted 15 Dec 2026, arXiv:2612.24764", "DOI: 10.48550/arXiv.2612.24764"], link: { label: "arXiv", href: "https://arxiv.org/abs/2612.24764" }, link2: { label: "DOI", href: "https://doi.org/10.48550/arXiv.2612.24764" } }
    ]
  },
  "atlas": {
    cite: "Data: ATLAS Open Data, CERN",
    cover: { title: "Our rebuilt ATLAS diphoton analysis runs up to $20\\times$ faster", text: "ATLAS Open Data is CERN's public release of proton collision data from the ATLAS detector.", meta: "Research Assistant, LMU Munich, April to November 2024. Four-person team with the ATLAS Open Data team." },
    slides: [
      { ch: "Motivation", title: "A published analysis should rerun on open data", bullets: ["The 2015 to 2016 Higgs to two photons analysis", "Rebuilt as a transparent workflow that others can rerun"] },
      { ch: "Method", title: "Awkward Array replaced pandas for nested event data", bullets: ["Billion-event datasets at petabyte scale", "Nested particle lists fit Awkward Array, so fewer copies", "Automated validation and anomaly checks on pre-release data"] },
      { ch: "Result", title: "Up to $20\\times$ faster, with about 50% more usable events", bullets: ["Validation showed new datasets yielded fewer usable events", "Stronger filtering recovered them; the peak near 125 GeV appears"] },
      { ch: "Open questions", title: "This reproduces a known result, not a new measurement", bullets: ["The workflow is built for reruns and scrutiny", "The same validation habit carries into every later project"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "portwatch": {
    cite: "Data: IMF PortWatch, public data",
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
    cite: "Data: FRED, Federal Reserve Bank of St. Louis",
    cover: { title: "Our model nowcast Q3 2025 U.S. real GDP growth at 2.2%", text: "A nowcast is an estimate of the current quarter's GDP growth made before the official release.", meta: "Ilgaz Kuscu, August to December 2025." },
    slides: [
      { ch: "Motivation", title: "Official GDP arrives weeks after the quarter ends", bullets: ["Monthly indicators arrive earlier", "So they can estimate growth before the release"] },
      { ch: "Method", title: "An ARIMAX(1,1,1) model on FRED indicators", bullets: ["Trained on 2011 to 2024, evaluated out of sample", "Framework supports up to 30 indicators"], tex: "\\Delta y_t = c + \\phi\\,\\Delta y_{t-1} + \\theta\\,\\varepsilon_{t-1} + \\beta^{\\top} x_t + \\varepsilon_t", look: "$y$: real GDP; $x_t$: monthly FRED indicators; one autoregressive and one moving-average term." },
      { ch: "Open questions", title: "One quarter is one data point, so track error over releases", bullets: ["The 2.2% nowcast was made before the official release", "Error needs many quarters to judge"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  },
  "imf-geopulse": {
    cite: "GWU Data Science capstone, Spring 2027",
    cover: { title: "The IMF GeoPulse capstone starts in spring 2027", text: "IMF GeoPulse is a GWU Data Science capstone with the IMF on geopolitical data.", meta: "One of 3 students selected. Spring 2027." },
    slides: [
      { ch: "Method", title: "We apply optimization methods to geopolitical data", bullets: ["Scope set with the project team in spring 2027"] },
      { ch: "Open questions", title: "Results will be added when the capstone runs", bullets: ["Nothing is reported before the work starts"], link: { label: "Code", href: "https://github.com/ilgazkuscu" } }
    ]
  }
};

// DataPol Club analyses. Only what Ilgaz stated; no added facts.
window.SITE.datapol = {
  france: {
    title: "France Protests: Why This Is Not May 1968",
    license: "The first published analysis of GWU DataPol Club, December 2026.",
    authors: [
      ["Ilgaz Kuscu", "Founder, DataPol Club", ["en", "de", "tr"]],
      ["Bengisu Sisik", "Lead Analyst, European News, DataPol Club", ["en", "fr", "it", "de", "tr"]]
    ],
    summary: "We are two members of GWU DataPol Club who asked whether the 2026 protests in France could become another May 1968. Our answer is no. In 1968 about two thirds of workers went on strike; in 2026 at most 16% of teachers and 10% of state civil servants did, and street turnout has halved roughly every week since its November 5 peak. We expect a return to normal until the presidential election on April 18, 2027.",
    sections: [
      ["Question", "High school students started the 2026 protests in September, and the movement grew into marches over living costs. Could it escalate the way May 1968 did?"],
      ["Why workers matter", "Students can fill the streets, but only workers can stop the economy. In 1968 two thirds of the labor force struck. In 2026 the best strike day reached 15.8% of teachers, and civil service strikes fell from about 10% to 2.6% within twelve days.", 1],
      ["How big it got", "In 1968 strikers grew from 2 million to about 10 million in two weeks. In 2026 protesters peaked at 575,000 and fell to 48,000 six weeks later.", 2],
      ["Compared with the population", "At its peak, 1968 involved about 20% of the population. The 2026 protests never passed 1%.", 3],
      ["It is fading", "Since the November 5 peak, turnout has halved about once a week. A simple trend line fits the six protest days well.", 4],
      ["Our call", "The 2026 protests did not turn into a labor movement, and they are getting smaller. We do not expect a May 1968, and we expect a return to normal until the presidential election on April 18, 2027."],
      ["About DataPol Club", "Ilgaz Kuscu founded DataPol Club at The George Washington University in 2026 to bring data science, international relations and history students together on ongoing crises. This page is the club's first published analysis. GWU students who want to join can write to ilgazkuscu@gmail.com."]
    ],
    figs: {
      1: ["img/papers/fr-strike.svg", "Share of workers on strike, 1968 and 2026", "Share of workers on strike. 1968 covers the whole labor force; 2026 covers the public sector, the group the unions called out. 2026 rates are the French ministries' own counts. Sources are printed under the chart."],
      2: ["img/papers/fr-count.svg", "Strikers in 1968 and protesters in 2026 by day, log scale", "People mobilized by day since the first national day, on a log scale so both movements are visible. 1968 counts strikers; 2026 counts street protesters, so the gap shows that 2026 produced marches, not a strike wave. Sources are printed under the chart."],
      3: ["img/papers/fr-share.svg", "Mobilization as a share of the population, 1968 and 2026", "The same counts as a share of each year's population, on a linear scale. Sources are printed under the chart."],
      4: ["img/papers/fr-decay.svg", "Post-peak decay of 2026 turnout with a log-linear fit", "2026 turnout after the November 5 peak, with a trend line. On this scale a straight line means turnout halves at a steady pace. Data are printed under the chart."]
    },
    sources: [
      ["French-language sources", "", "h"],
      ["Acteurs publics, public-sector strike rates, November 5, 2026", "https://acteurspublics.fr/articles/pres-de-10-de-grevistes-dans-la-fonction-publique-detat/"],
      ["Acteurs publics, public-sector strike rates, November 17, 2026", "https://acteurspublics.fr/articles/journee-de-mobilisation-259-de-grevistes-dans-la-fonction-publique-detat/"],
      ["Economie Matin, strike rates by branch of the public sector, November 6, 2026", "https://www.economiematin.fr/?p=238550"],
      ["Service-Public.fr, 2027 presidential election dates", "https://www.service-public.gouv.fr/particuliers/actualites/A15053?lang=fr"],
      ["INSEE, population of France on 1 January 2026", "https://www.insee.fr/fr/statistiques/8719824"],
      ["English-language sources", "", "h"],
      ["Interior Ministry protest counts via Reuters, AP, AFP and Al Jazeera, October to December 2026", ""],
      ["Le Temps, public-sector strike rates, September 30, 2026", "https://www.letemps.ch/en/world/france/in-france-several-hundred-thousand-public-sector-workers-marched-on-tuesday-for-more-resources"],
      ["Hoyles, General Strike France 1968: A Factory by Factory Account", "https://www.marxists.org/history/usa/pubs/sojournertruth/gsif.html"],
      ["Workers World, Hour of Decision Nears in France, June 6, 1968", "https://www.marxists.org/history/etol/writers/marcy/1968/hour-of-decision-nears-in-france.html"],
      ["May 68, Wikipedia (strike size and share of the population)", "https://en.wikipedia.org/wiki/May_68"],
      ["Encyclopedia.com, General Strike: France 1968", "https://encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/general-strike-france"]
    ]
  }
};

// Blog entries that live elsewhere on the site. Markdown posts go in posts/.
window.SITE.blogLinks = [
  { date: "2026-12-02", title: "France Protests: Why This Is Not May 1968", kind: "DataPol analysis", summary: "Two members of GWU DataPol Club compare the 2026 protests in France with May 1968.", href: "datapol-france.html" }
];
