# Production Java, Low-Level Design & Spring Boot Engineering — Master Roadmap V5.0

**Edition:** Dual-Repository Production Engineering Academy • Application Networking • Technical Communication • Interview Mastery  
**Status:** Curriculum specification submitted for learner review; not an implemented application, authored lesson, executed lab or certification of mastery.  
**Date:** 2026-12-04  
**Audience:** Experienced Java/Spring backend engineers seeking independently demonstrable Senior/Staff-level engineering competence.  
**Academy:** https://github.com/fasiltadesse22/java-spring-engineering-academy  
**Independent project:** https://github.com/fasiltadesse22/facilityflow-platform

## 1. Mission and source audit

Develop deep, transferable engineering judgment: derive what Java and Spring code actually does, prove correctness, measure resource behavior, diagnose failures, compare alternatives and explain decisions in clear English. This is not a framework tutorial, certification path or interview cheat sheet.

### Source and revision authority

V3 (application-networking integration) and V4 (communication/interview integration), as supplied in the preceding conversation, define the minimum curriculum: 9 phases, 33 clusters, FacilityFlow, project-first execution and four independent mastery dimensions. The prior versions are conversation sources, not files already present in this new repository. V5 preserves their technical territory, expands gaps, and uses the current academy repository conventions below. No full independent historical file diff is claimed.

Read-only methodological references inspected on main:
- [Distributed Systems roadmap](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/docs/roadmap/MASTER_ROADMAP_V1.md), blob eea9473ebdd973e55e267e8dbea831eadca61908 (opening architecture and pedagogy).
- [Distributed Systems dual-repository contract](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/docs/contracts/DUAL_REPOSITORY_EXECUTION_CONTRACT_V1.md), blob 2896db71913e66f711a6b38958bd32475eeaa98c.
- [DevOps roadmap](https://github.com/fasiltadesse22/devops-platform-engineering-academy/blob/main/docs/roadmap/MASTER_ROADMAP_V1.md), blob 10ed9a5c13c3d93dc911a3506f899d261fb618a1 (opening structure and governance).
- [DevOps dual-repository contract](https://github.com/fasiltadesse22/devops-platform-engineering-academy/blob/main/docs/contracts/DUAL_REPOSITORY_EXECUTION_CONTRACT_V1.md), opening lifecycle and Git policy inspected.
- [DevOps project evolution map](https://github.com/fasiltadesse22/devops-platform-engineering-academy/blob/main/docs/roadmap/PROJECT_EVOLUTION_MAP_V1.md), blob 232e95bb5a05f6015cd0960a540659f27210b942.
- [DevOps current-state recovery](https://github.com/fasiltadesse22/devops-platform-engineering-academy/blob/main/docs/governance/CURRENT_STATE.md), blob 101e6879b1cc4f9ad1e606ca217a06019c09f477, and [progress ledger](https://github.com/fasiltadesse22/devops-platform-engineering-academy/blob/main/docs/progress/PROGRESS_LEDGER.md), blob 4d71264b8ff410e47767c4f4748957fd9e2e6991 (recent checkpoints).

Both new repositories were confirmed accessible with push permission and empty by GitHub contents API before authoring; default branch is main, not yet an implemented baseline. They are public; do not include private professional details, secrets, credentials or unsanitized evidence. No changes to either reference academy or FacilityFlow are authorized by this roadmap-only task. Some guessed Distributed Systems governance/ledger paths did not resolve; use verified references above, not inferred contents.

### Coverage and dependency findings

V4's strengths: full language/JVM/concurrency arc, networking before thread execution, substantial LLD, Spring internals, actual relational correctness, performance/diagnostics, separate interview and communication practice. Retain all. Gaps relative to the intended depth (absence of explicit scope, not proof of absent expertise):
- Build/test feedback appeared primarily late; add 1.5 while bootstrapping minimal verification in 1.1. Full Maven engineering remains 9.1, full testing remains 7.3.
- Native resources and process-level JVM evidence were scattered: add 2.4, preserve GC/profiling clusters.
- Object design lacked explicit modular-monolith boundary enforcement: add 4.5; no new microservices.
- 6.2 overloaded HTTP clients, TLS, pooling and entire WebFlux curriculum. Split full reactive execution into 6.6, retain introductory WebClient and client-specific mechanics in 6.2. This makes reactive comparison possible after relational resources/transactions, without requiring a reactive rewrite.
- Relational schema/query-plan/migration depth was not explicit: SQL and schema basics in 6.3, add 6.7; retain Hibernate/transactions.
- Security hardening beyond authentication/authorization was under-specified: add 7.4 while applying safe defaults early.
- Capacity/admission control and regression reasoning deserve 8.4; retain performance, incidents and observability.
- V4 listed many internal parts but actual lesson scope and count must be derived from dependency/failure/evidence analysis, never compressed into fixed counts.
- V4 technical effort estimates did not fully budget expansions. V5 uses revised planning bands, not promises; no existing objective is removed.

### Non-negotiable outcomes

Independently: (1) predict Java semantics and JVM behavior from guarantees and evidence; (2) design and test correct concurrent objects and applications; (3) explain socket, HTTP, MVC and reactive execution down to relevant OS/library boundaries; (4) defend LLD and framework choices; (5) preserve transaction/security invariants and diagnose query/pool behavior; (6) measure and investigate production-like failures without mistaking symptoms for causes; (7) safely build, modernize and shut down; (8) solve unfamiliar Java coding/LLD problems and communicate mechanisms, evidence and uncertainty; (9) distinguish learning artifacts from professional production experience.

## 2. Four-course architecture and boundaries

| Responsibility | Course 1 (this academy) | Ownership elsewhere |
|---|---|---|
| Java, JVM, threads, application execution | Language, runtime, resource and correctness mechanisms | Course 2 distributed concurrency; Course 3 OS/platform mechanics |
| DNS/TCP/TLS/HTTP | Java resolution, sockets, client/server, TLS trust, timeout and exception behavior | Course 2 distributed contracts, discovery, deadlines/retry safety; Course 3 DNS infrastructure, packet forwarding, NAT, namespaces, CNI, VPC, ingress and infrastructure TLS |
| Persistence and communication | JDBC/JPA, SQL, local transactions, application clients | Course 2 distributed consistency, Kafka, Redis, service boundaries and messaging |
| Security and reliability | Java/Spring controls, fault diagnosis, capacity and testing | Course 2 system resilience; Course 3 infrastructure controls, deployment, SRE |
| Design | Object responsibility, module boundaries, implementation trade-offs | Course 2 domain/service decomposition and system design |
| Build and operations | Maven/artifacts, application lifecycle, metrics/diagnostics | Course 3 Docker/Kubernetes/AWS/Terraform/CI/CD/GitOps and platform operations |
| Communication/interview | Java-specific technical speaking, coding, LLD, debugging and evidence | Course 2 system-design interviews; Course 4 general English, podcasts, behavioral interviews, branding, recruitment, relocation, publication and career strategy |

Course 2 uses Food Ordering Platform. Course 3's currently inspected authoritative roadmap names its independent PetClinic fork for parallel study; later transfer to Food Ordering is separate. This supersedes the older planning assumption that Course 3 waits for/continues Food Ordering. No dependency on either project for Course 1. Provide concise just-in-time context where required. No standalone networking course, Kafka/Redis curriculum, cloud labs or career strategy in Course 1.

## 3. Dual-repository architecture and execution governance

- Academy is the authoritative curriculum, full blueprints, structured deep-learning manuscripts, React/TypeScript UI, visual models, assessments, provenance and progress. FacilityFlow is the source of implementation truth: Java source, configuration, schema, tests, isolated labs, ADRs and real evidence. Two independent repos, no monorepo or coupled commit assumptions.
- After approval, Phase 0 creates contracts, project evolution map, current-state recovery entry, progress ledger, evidence registry and academy foundation. This task creates only this roadmap. Phase 0 is not a technical cluster or claim of application progress.
- Future academy: React/TypeScript (Vite/structured content or MDX after verification), expandable Phase → Cluster → Chapter → Part navigation, roadmap/blueprint readers, deep continuous reading, generous reading width, clear typography, light/dark themes, minimal heavy boxes, purposeful reusable diagrams and simulations, accessible controls and text equivalents. Follow Visual Textbook V2 and desktop-first browser verification. Mobile test execution is not a required gate unless explicitly requested; maintain basic responsive accessibility. No technology/library choice without actual validation.
- Source authority hierarchy: accepted roadmap → approved scoped blueprint → execution contract and accepted ADRs → actual code/config/commits → actual evidence. Progress ledger summarizes verified checkpoints; typed lesson registry is authored/navigation status authority; provenance indexes history and must not create a competing progress authority. Human mastery separate. Do not rely on chat memory. Start each task by resolving both live main SHAs, read CURRENT_STATE, latest ledger, exact blueprint/contract, predecessor and affected source/tests; stop scope drift, surface contradictions and recover baseline.
- Lesson types: A persistent project evolution, B isolated controlled lab, C concept/analysis (no forced Java change), D academy evolution. Multiple types may apply. Supporting tests/docs/instrumentation are explicit. For every part, justify real change or no-change. A simulation is an explanatory model, not application runtime evidence.
- Blueprint derivation: inventory every roadmap obligation, map prerequisites, causal/execution, failure windows, evolution and experiment/evidence graphs; derive natural Chapter → Part boundaries with traceability, no arbitrary part count. The numbered learning units below are scope anchors, not frozen lesson IDs; a later blueprint can refine/subdivide while retaining mapping and preventing gaps.
- Per-part order: recover exact baseline → define problem and invariants → state alternatives/hypothesis/prediction → implement justified change or controlled lab → compile/test/measure actual work → freeze source checkpoint → author complete textbook lesson grounded in that checkpoint → integrate visuals/exercises → verify academy → assess/handoff. For conceptual lessons use source inspection and declared model instead of invented implementation. Preserve fragile baseline in isolated fixtures; default branch stays sound.
- Evidence record: roadmap/cluster/part, source and resulting immutable SHAs for each changed repo, classification, affected invariant, exact commands/environment/workload/exit status, raw observations or sanitized artifact links, limitations, alternatives/ADR, lesson source and next dependency. Distinguish EXPECTED/PLANNED, SOURCE-INSPECTED, BUILD-VERIFIED, RUNTIME-VERIFIED, FAILED, NOT RUN/BLOCKED, UNRESOLVED. Never claim successful commands, measurements, merge or CI status without result. Use separate statuses for implementation, authored learning and human mastery.
- Git: scoped branch/PR per independently changed repo after initial commit, non-destructive history, review diff and relevant real checks, record actual merge status, freeze immutable checkpoint and append post-merge ledger/provenance. No future merge SHA required pre-merge; avoid self-referential manifest. If blocked, retain branch and report; no automatic merge over failing required checks. Do not modify unrelated repos. No publication of credentials or personal information.
- Verification: Java clean Maven build, appropriate unit/integration/failure tests, real PostgreSQL tests where required; academy lockfile-based install/build/lint/unit/registry/provenance checks and desktop Chromium lesson navigation/rendering where applicable. Test exact changed scope and affected regression. A roadmap-only change has document checks, not fabricated Java/React test runs.

## 4. FacilityFlow baseline and invariants

FacilityFlow is an independent facility booking and operations platform. Target Java 25 LTS; verify exact JDK, compatible stable Spring Boot, Maven, PostgreSQL, library versions, licenses and preview feature status during actual initialization. Start plain Java with minimal Maven/JUnit; Spring adoption is a later justified phase. Early bootstrap commands/tests precede comprehensive build cluster. Use a modular monolith, local adapters and controlled external-calendar test server; no default microservices, Kafka, Redis, cloud deployments or real external accounts.

Initial domain: facilities/resources, availability, reservation creation/modification/cancellation, explicit outcomes, authorization and audit/reporting as later requirements. Active reservations for the same resource must not overlap. Intervals are half-open [start,end), start strictly before end; overlap iff a.start < b.end AND b.start < a.end. Define active state and time/zone policy before implementation. Temporary single-process guard in 3.1 is an educational step, never a multi-instance guarantee; 6.5 must prove database-backed enforcement (PostgreSQL exclusion constraint with appropriate range/resource identity and active-state predicate or justified equivalent), concurrency and migration. Cancellation/reschedule must preserve required invariants; external calendar lookup is controlled supplemental data, not automatic authority over booking correctness. Tenant identity, resource identity, authorization and DB constraints must remain consistent. Add features only as justified. Preserve reference implementations for comparable experiments; avoid simultaneous business and execution-model changes.

## 5. Dependency and effort overview

Nine technical phases, 40 clusters, 228 numbered scope anchors. 1265–1870 core technical hours (planning bands include implementation, experiments, failure diagnosis and verification; not guaranteed durations). Interview/English/coding time is additive, not deducted from technical depth. Phase 0 setup effort is separate. Earlier clusters introduce minimum operational prerequisites; later clusters deepen them.

| Phase | Clusters | Technical hours | Outcome |
|---|---:|---:|---|
| 1. Java semantics, contracts, I/O and engineering foundations | 5 | 130–195 | Reason precisely about Java programs and resource ownership before framework abstractions; establish a reproducible minimal project. |
| 2. JVM execution, memory, optimization and diagnostic foundations | 4 | 105–155 | Relate source-level behavior to runtime execution, memory management and trustworthy measurements. |
| 3. Concurrency, asynchronous work and network execution models | 4 | 135–200 | Prove shared-state correctness and choose execution models under explicit workload and capacity constraints. |
| 4. Low-level design, object collaboration and maintainable software | 5 | 155–230 | Turn business requirements into correct, evolvable Java collaborations; defend design without pattern cargo cult. |
| 5. Spring Framework and Spring Boot internal execution | 4 | 125–180 | Trace container construction, interception, configuration and lifecycle rather than memorizing annotations. |
| 6. HTTP, outbound communication, relational persistence and transaction correctness | 7 | 260–380 | Trace complete application requests and prove database-backed correctness; compare execution models without changing business semantics. |
| 7. Application security, testing and correctness assurance | 4 | 130–195 | Enforce trust boundaries and establish reproducible evidence; test adversarial behavior throughout, deepen here. |
| 8. Performance, resource saturation and production diagnostics | 4 | 135–200 | Identify actual bottlenecks with repeatable measurement and explain incidents causally. |
| 9. Build lifecycle, runtime evolution and Staff-level engineering | 3 | 90–135 | Safely build, start, stop, upgrade and defend a mature Java/Spring application. |
| Total | 40 | 1265–1870 | Transferable application engineering |

Key prerequisite edges: 1.1→1.2→1.3→1.4→3.2→3.3→3.4→6.2/6.6; 1.5→all experimental work; 2.1→2.2→2.3→2.4/8.1; 3.1→3.2/4.3/6.5; 4.1→4.2→4.3→4.4→4.5→5.1; 5.1→5.2→5.3→5.4→6.1; 6.1→6.2/6.3→6.4→6.5→6.6/6.7; 7.1→7.2→7.3→7.4; 8.1→8.2→8.3→8.4→9.2/9.3. Testing, observability, security, resource ownership and communication begin at first need, not only in dedicated later clusters. Maven bootstrap in 1.1 and test foundations in 1.5 precede deeper 9.1. HTTP client lab in 3.x, if needed, uses minimum prerequisites or raw TCP; full HTTP taught in 6.x. Each cluster has a gate; phase assessment integrates transfer and authentic project walkthrough. Do not wait for other courses.

## 6. Complete technical curriculum

Each cluster has scope anchors, practical outcomes, experiments, evidence, failure analysis, communication/interview integration, portfolio candidates and exit criteria. Every future part expands its mechanism, execution sequence, correctness guarantees and non-guarantees, resource consequences, failure paths, alternatives, production context and specific evidence plan. Where a part does not need an application change, use an isolated lab or conceptual analysis. No experiment below has been performed in this roadmap-only execution. All outputs are proposed.

### Phase 1 — Java semantics, contracts, I/O and engineering foundations

**Engineering outcome:** Reason precisely about Java programs and resource ownership before framework abstractions; establish a reproducible minimal project.

#### Cluster 1.1 — Java program execution, object semantics and correctness

**Engineering question / purpose:** What does a Java expression, object or resource operation actually do?

**Prerequisites:** Basic programming familiarity; no assumed mastery. **Technical effort:** 25–35 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 1.1.1 Compilation, packages, modules overview, source/class files, entry points, Maven bootstrap and first executable test; distinguish javac, java and JVM.
- 1.1.2 Primitives, widening/narrowing, overflow, floating-point and BigDecimal semantics, boxing, reference values, null, aliasing and parameter passing.
- 1.1.3 Construction, initialization order, static/instance state, final fields, access control, inheritance, overload resolution, override dispatch and object lifetime.
- 1.1.4 Identity, equals/hashCode contracts, immutable value objects, records, defensive copies and shallow versus deep immutability.
- 1.1.5 Checked/unchecked exceptions, cause chains, finally, suppressed exceptions, AutoCloseable and ownership.
- 1.1.6 java.time, Clock, Instant, zones, DST, duration, half-open intervals, validation and reservation invariants.

**FacilityFlow evolution:** Minimal plain-Java FacilityFlow build with resource IDs, immutable intervals, reservation contracts, deterministic Clock and tests; do not introduce Spring Boot yet.

**Experiments and evidence:** Predict aliasing, overflow, mutable hash key, initialization and cleanup behavior; run tiny Java tests; inspect exceptions including suppressed failures and DST boundaries.

**Failure analysis and alternatives:** Invalid interval, null, mutable alias, inconsistent equality, leaked resource; reproduce and repair one without conflating object reachability with resource closure. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain pass-by-value and interval boundaries; review value-object PR; interview: predict dispatch and equality in unfamiliar code. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Private experiment notes; public candidate: value-object correctness with boundary tests. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Derive behavior from language contracts and enforce interval invariants; hand off explicit value semantics to 1.2. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 1.2 — Type systems, generics, collections and data transformation

**Engineering question / purpose:** How do type and representation choices constrain correctness and algorithmic cost?

**Prerequisites:** 1.1. **Technical effort:** 25–40 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 1.2.1 Nominal types, subtyping, polymorphism, array covariance, invariance and erasure; casts and runtime type checks.
- 1.2.2 Type parameters, bounds, wildcards, PECS, generic methods, bridge methods, raw types, varargs and heap pollution.
- 1.2.3 List/set/map contracts, equals/hashCode, hash collisions, ordering, comparator transitivity, iteration and mutation.
- 1.2.4 ArrayList, linked structures, HashMap, TreeMap, HashSet, queues and priority queues; complexity, amortized cost, locality and representative workload selection.
- 1.2.5 Streams, spliterators, collectors, grouping, ordering, laziness, side effects, parallel-stream preview and ownership.

**FacilityFlow evolution:** Add typed resource catalog and availability queries; justify index structures without premature optimization.

**Experiments and evidence:** Compare lookup and insertion under controlled distributions; trigger broken comparator, collision, mutable key and unsafe cast; test immutable views and iteration.

**Failure analysis and alternatives:** Type erasure confusion, invalid comparator, accidental mutation, hidden quadratic work; distinguish asymptotic claim from measured timing. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain lookup from equality/hash contracts; defend collection selection; interview: choose map/set/list under changed constraints. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Technical-writing candidate: collection contracts and workload comparison. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Correctly predict generic compilation/runtime behavior and collection operations; unlock algorithms strand A. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 1.3 — Modern Java, functional programming and explicit contracts

**Engineering question / purpose:** How can Java express intent, legal states and failures without incidental complexity?

**Prerequisites:** 1.1–1.2. **Technical effort:** 25–40 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 1.3.1 Functional interfaces, lambdas, capture, method references, composition, effectively final and evaluation.
- 1.3.2 Streams and collectors in depth: reduction associativity, encounter order, laziness, short-circuiting, side effects, parallelism constraints.
- 1.3.3 Records, sealed hierarchies, pattern matching and switch; exhaustiveness, null and compatibility; distinguish stable from preview features.
- 1.3.4 Optional, nullability, pre/postconditions, exceptions versus typed outcomes, defensive API contracts.
- 1.3.5 Public API evolution, binary/source/behavioral compatibility, state transitions and legal commands.

**FacilityFlow evolution:** Introduce explicit booking outcomes, cancellation state contracts and query pipelines; keep domain independent of transport.

**Experiments and evidence:** Compare imperative and functional implementations with equal behavior; test state exhaustiveness, accidental side effects and invalid transitions.

**Failure analysis and alternatives:** Optional misuse, swallowed failures, non-associative reduction, contract drift. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain exception vs result design; API review; interview: predict a stream and refactor a contract. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** API evolution case study, subject to evidence review. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Prove behavior and articulate representation trade-offs; handoff to I/O ownership and later LLD. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 1.4 — Java I/O, sockets and application networking foundations

**Engineering question / purpose:** What happens when Java establishes a connection, exchanges bytes and closes resources?

**Prerequisites:** 1.1–1.3. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 1.4.1 Byte/character streams, encodings, buffering, files, paths, EOF and partial I/O; resource boundaries.
- 1.4.2 Hosts, IPv4/IPv6, ports, endpoints, local/remote addresses, client/server roles, listening vs established sockets, DNS and InetAddress caching; OS/JVM boundary.
- 1.4.3 TCP connect/accept/read/write, handshake/teardown conceptual, ephemeral ports, Socket/ServerSocket, timeout and relevant socket options (TCP_NODELAY, keepalive, buffers).
- 1.4.4 TCP byte stream vs messages, length/delimiter framing, partial reads, flush, half-close and graceful closure.
- 1.4.5 Failure behavior: refused, connect/read timeout, reset, broken pipe, EOF, DNS failure, peer disconnect; exception ambiguity and cleanup.
- 1.4.6 Repeatable local TCP lab and lifecycle instrumentation; conceptual transport limits, no full protocol implementation.

**FacilityFlow evolution:** Isolated local TCP lab with simple resource-availability protocol; not production HTTP transport; preserve same framing for later concurrency comparisons.

**Experiments and evidence:** Use ephemeral ports and controlled peers; split/coalesce writes, delay data, half-close, abruptly close, leak then clean up; capture timings, exceptions and resource observations. Never assume exact OS error mapping.

**Failure analysis and alternatives:** Hang due to missing read timeout, framing corruption, unbounded message length, failed DNS, unclosed socket; validate bounded input and cleanup. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Trace connect→send→read→close; explain TCP vs message; interview: reconstruct partial messages and diagnose EOF vs timeout. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Public candidate: bounded reproducible socket lifecycle lab. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Explain OS vs library vs application responsibilities; establish blocking baseline for Phase 3. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 1.5 — Reproducible Java development, test foundations and code hygiene

**Engineering question / purpose:** How do we establish trustworthy feedback before changing a growing application?

**Prerequisites:** 1.1–1.4; minimal Maven/JUnit introduced in 1.1. **Technical effort:** 20–30 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 1.5.1 JDK/toolchain selection, Maven wrapper, lifecycle, dependency scopes, test execution, reproducible commands and tool versions.
- 1.5.2 JUnit assertions, parameterized/boundary tests, fixtures, deterministic clocks, test naming and test isolation.
- 1.5.3 Debugger, stack traces, logging basics, meaningful exceptions and inspectable failing tests.
- 1.5.4 Dependency and package hygiene, static analysis, compiler warnings, basic security scanning and source provenance.
- 1.5.5 Git checkpoints, test result provenance, minimal CI specification and reproducibility review; full build/dependency depth in 9.1.

**FacilityFlow evolution:** Consolidate clean root build, domain tests and isolated network lab; no mandatory app framework or deployment.

**Experiments and evidence:** Run clean checkout verification; compare intentionally failing vs fixed test; verify deterministic fixture/time and resource cleanup.

**Failure analysis and alternatives:** Skipped tests, environment-dependent builds, flaky sleeps, wrong source level, accidental dependency leakage. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain what a green test proves; review test PR; interview: design boundary tests and diagnose build failure. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Reproducible build/test guide; private raw logs. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Rebuild from clean state with exact toolchain and evidence; hand off reliable experiments to JVM phase. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 1 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 2 — JVM execution, memory, optimization and diagnostic foundations

**Engineering outcome:** Relate source-level behavior to runtime execution, memory management and trustworthy measurements.

#### Cluster 2.1 — Compilation, bytecode, class loading and runtime execution

**Engineering question / purpose:** How does Java source become executable JVM behavior?

**Prerequisites:** 1.1–1.5. **Technical effort:** 25–35 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 2.1.1 Class-file structure, constant pool, bytecode instructions, operand stack and frames; javap.
- 2.1.2 Class loading, delegation, linking (verification/preparation/resolution), initialization and class identity.
- 2.1.3 Method invocation instructions, virtual/interface dispatch, reflection, method handles, invokedynamic and lambdas.
- 2.1.4 Interpreter, compilation overview, runtime/native boundaries including Java socket calls.
- 2.1.5 JPMS readability/exports/opens, classpath/module path and reflective access; diagnose linkage errors.

**FacilityFlow evolution:** Bytecode and class-loading lab using existing value types, catalog and socket calls; no forced core redesign.

**Experiments and evidence:** Inspect bytecode and class-load logs; reproduce initialization order, isolated class identity and version mismatch; distinguish spec guarantees from HotSpot observations.

**Failure analysis and alternatives:** ClassNotFoundException, NoClassDefFoundError, linkage/initialization errors, reflective access failure. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Trace source→class→load/link/init→invoke; explain classloader identity in unfamiliar example. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Bytecode/classloading investigation with exact JDK. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Predict class initialization and distinguish source/API from runtime implementation; hand off to memory. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 2.2 — JVM memory, allocation and garbage collection

**Engineering question / purpose:** How do memory allocation, reachability and GC affect throughput and latency?

**Prerequisites:** 2.1. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 2.2.1 Heap, thread stacks, frames, metaspace, code cache, native memory and object representation; avoid assumed object sizes.
- 2.2.2 Allocation, TLABs, escape, roots, reference types, reachability, finalization caveats and cleaners vs explicit close.
- 2.2.3 Generational concepts, barriers, marking, evacuation, compaction, safepoints, stop-the-world vs concurrent work; G1 and ZGC trade-offs by verified JDK.
- 2.2.4 GC logs, heap dumps, dominators, retention paths and allocation profiles.
- 2.2.5 Heap/direct buffers, byte arrays, native resource pressure, streaming vs buffering and allocation rate.

**FacilityFlow evolution:** Memory lab using resource catalog and TCP payloads; compare bounded streaming vs full buffering.

**Experiments and evidence:** Measure allocations/retention/GC under controlled heap and payload; collect JFR/GC logs and heap observations; separate live set from allocation rate.

**Failure analysis and alternatives:** OOM variants, retained cache, direct-buffer pressure, GC overhead; never treat heap increase as universal fix. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain allocation vs retention; present memory investigation; interview: choose evidence for suspected leak. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Reproducible memory investigation with workload limits. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Distinguish memory pools, prove retention hypothesis and state collector trade-offs. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 2.3 — Runtime optimization and JVM diagnostic foundations

**Engineering question / purpose:** How can observed runtime behavior differ from naive source-level performance assumptions?

**Prerequisites:** 2.1–2.2. **Technical effort:** 25–40 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 2.3.1 Interpreter, tiered compilation, profiling, warm-up and compiled code.
- 2.3.2 Inlining, speculative optimization, deoptimization, escape analysis and scalar replacement; implementation caveats.
- 2.3.3 Safepoints, thread dumps, CPU vs wall time, sampling bias and JFR/JMC basics.
- 2.3.4 Benchmark design, JMH forks/warmup, dead-code elimination, constant folding, allocation and measurement variance.
- 2.3.5 Compare CPU work vs blocking I/O and diagnostic hypothesis testing.

**FacilityFlow evolution:** Establish repeatable CPU-bound and I/O-bound workloads; preserve raw baselines.

**Experiments and evidence:** Run suitable JMH or focused harness, inspect compilation/profile evidence, compare cold/warm and wall/CPU time; report environment and uncertainty.

**Failure analysis and alternatives:** Misleading microbenchmark, observer effect, cold-start bias, confusing waiting with CPU. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain a benchmark's limitations; interview: identify missing measurements and propose discriminating test. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Measurement methodology case study. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Design a falsifiable hypothesis and valid comparison; prepare for concurrency. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 2.4 — Native resources, process boundaries and advanced JVM investigation

**Engineering question / purpose:** Why can a healthy Java heap coexist with an unhealthy process?

**Prerequisites:** 1.4, 2.2–2.3. **Technical effort:** 20–30 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 2.4.1 JVM process, OS threads, stacks, file descriptors and native handles; focused process limits, not Linux administration.
- 2.4.2 Direct memory, mapped buffers, native allocations and Native Memory Tracking capabilities/limits.
- 2.4.3 jcmd, JFR, process RSS vs heap, thread and handle evidence; native diagnostics in disposable environments.
- 2.4.4 Error diagnostics: OOM variants, thread creation failure, fatal JVM logs, signal/exit distinctions and safe evidence handling.
- 2.4.5 Modern Java foreign-function/memory and JNI conceptual boundaries; optional minimal bounded experiment only where stable/version appropriate.

**FacilityFlow evolution:** Isolated resource pressure lab; core booking behavior unchanged.

**Experiments and evidence:** Compare heap/RSS/FD evidence and resource closure; controlled low limits only in isolated process; capture diagnostics without destabilizing host.

**Failure analysis and alternatives:** Native memory exhaustion, descriptor leak, thread resource exhaustion and misleading heap graphs. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain why heap metrics alone are insufficient; interview: distinguish native/heap/thread resource issues. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Technical-writing candidate: process resource diagnostic guide. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Identify next discriminating observation across JVM and OS; deeper OS networking belongs to Course 3. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 2 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 3 — Concurrency, asynchronous work and network execution models

**Engineering outcome:** Prove shared-state correctness and choose execution models under explicit workload and capacity constraints.

#### Cluster 3.1 — Java Memory Model and shared-state correctness

**Engineering question / purpose:** What guarantees make shared-state operations correct under interleaving?

**Prerequisites:** 1.1–1.3, 2.1–2.3. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 3.1.1 Threads, lifecycle, interleavings, race vs data race, Java thread states vs OS scheduling; RUNNABLE can include native I/O.
- 3.1.2 Atomicity, visibility, ordering, happens-before, final-field semantics and safe publication.
- 3.1.3 Monitors, synchronized, volatile, reentrant locks, conditions, wait/notify, interruption and lock ordering.
- 3.1.4 Atomics, CAS, compound operations, concurrent maps/collections, LongAdder, contention and memory visibility.
- 3.1.5 Linearizability at object boundary, invariant ownership, immutable snapshots, thread confinement and deadlock/livelock/starvation.
- 3.1.6 Coordinated tests, stress/JCStress-style reasoning and limits of testing vs proof.

**FacilityFlow evolution:** Add temporary single-process booking guard; prevent active same-resource overlap in one process, not across app instances.

**Experiments and evidence:** Use latches/barriers to reproduce check-then-act, lost update, unsafe publication and deadlock in bounded lab; validate correction with invariant reasoning and tests.

**Failure analysis and alternatives:** Visibility mistaken for atomicity, compound operations on thread-safe collection, lock order inversion; no false proof from one successful run. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain happens-before using an actual race; defend lock scope; interview: unfamiliar shared-state code. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Race/invariant case study with reproducible schedule. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Explain guarantees, scope and non-guarantees; local guard must be retired as distributed correctness authority in 6.5. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 3.2 — Executors, thread pools and asynchronous work

**Engineering question / purpose:** What happens when arrival rate exceeds execution capacity?

**Prerequisites:** 3.1, 1.4, 2.3. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 3.2.1 Runnable/waiting/blocked semantics, CPU vs I/O bound, concurrency vs parallelism, task vs thread.
- 3.2.2 ExecutorService, ThreadPoolExecutor core/max, worker lifecycle, queues, rejection and caller-runs trade-offs.
- 3.2.3 Thread-per-connection/request vs pooled execution; blocked reads, queueing and overload.
- 3.2.4 Future, CompletableFuture composition, completion executors, common pool, exception handling and aggregation.
- 3.2.5 Cancellation vs interruption, cooperative tasks, timeout vs actual termination, ThreadLocal and context leakage.
- 3.2.6 Scheduled work, shutdown, await termination, task ownership and bounded concurrency.

**FacilityFlow evolution:** Bounded audit/reporting executor and concurrent TCP lab variants; no external service needed.

**Experiments and evidence:** Compare sequential, thread-per-connection, fixed pool and bounded rejection; delay client reads; capture queue depth, thread stacks, CPU, latency and errors.

**Failure analysis and alternatives:** Worker starvation, deadlock from nested pool tasks, unbounded queues, abandoned futures and shutdown leaks. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Trace submit→queue→worker→wait→completion; review overload behavior; interview: diagnose starvation. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Executor overload lab and design note. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Choose capacity/rejection/cancellation policies using evidence; hand off to virtual threads. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 3.3 — Virtual threads, structured concurrency and execution-model selection

**Engineering question / purpose:** How do virtual threads change blocking execution costs without removing resource limits?

**Prerequisites:** 3.1–3.2, 1.4. **Technical effort:** 35–55 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 3.3.1 Platform vs virtual threads, carrier scheduling, mounted/unmounted behavior, thread-per-task.
- 3.3.2 Blocking I/O, pinning and version-dependent behavior, JFR diagnostics; never assume all blocking operations unmount.
- 3.3.3 Thread-local/context costs, scoped-value concepts and version status.
- 3.3.4 Task lifetimes, cancellation, structured concurrency concepts and explicitly verified API maturity; preview sandbox only.
- 3.3.5 Semaphores/admission control, downstream pool limits and CPU-bound workloads.
- 3.3.6 Compare platform/virtual execution under identical workload and bounded resources.

**FacilityFlow evolution:** Virtual-thread TCP variant and controlled concurrent reservation work; preserve platform baseline.

**Experiments and evidence:** Run idle connections, delayed reads, CPU work and scarce permits; measure thread/carrier behavior, latency, CPU, memory and cancellation.

**Failure analysis and alternatives:** Unbounded concurrency, downstream overload, pinning misdiagnosis, thread-local cost and failure propagation. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain what virtual threads solve and do not; design review with constraints; interview: choose execution model. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Measured model comparison with JDK/version caveats. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Defend model choice and limit concurrency independently of thread count. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 3.4 — Java NIO, selectors and readiness-driven networking

**Engineering question / purpose:** How can fewer platform threads coordinate many network connections?

**Prerequisites:** 1.4, 3.1–3.3. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 3.4.1 Distinguish synchronous/asynchronous from blocking/non-blocking and readiness/completion.
- 3.4.2 ByteBuffer position/limit/capacity, flip/clear/compact, heap/direct and channel semantics.
- 3.4.3 SocketChannel/ServerSocketChannel, non-blocking connect/accept/read/write, Selector and SelectionKey.
- 3.4.4 Per-connection framing state, partial writes, interest ops, selector wakeup, bounded buffering and cleanup.
- 3.4.5 Event loops, dispatch, asynchronous channels/completion concepts, scheduling, application backpressure and cancellation.
- 3.4.6 Compare blocking platform, virtual and selector models using same protocol/workloads.

**FacilityFlow evolution:** Add selector-driven TCP lab; preserve identical framing and reference implementations.

**Experiments and evidence:** Fragment reads/writes, slow consumers, many idle clients, CPU-heavy handler; capture buffers, loop delay, thread/CPU/memory and latency.

**Failure analysis and alternatives:** Data loss, selector spin, event-loop stalls, unbounded outbound buffer, incomplete close. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Trace selector readiness and buffer state; interview: partial write bug and model selection; present comparison. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Three-model network execution case study. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Explain readiness without claiming zero CPU cost or universal scalability; foundation for Reactor Netty. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 3 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 4 — Low-level design, object collaboration and maintainable software

**Engineering outcome:** Turn business requirements into correct, evolvable Java collaborations; defend design without pattern cargo cult.

#### Cluster 4.1 — Object-oriented design and responsibility assignment

**Engineering question / purpose:** Who owns each invariant, decision and resource lifecycle?

**Prerequisites:** 1.1–1.3, 3.1. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 4.1.1 Requirements, use cases, constraints, contracts and business invariant ownership.
- 4.1.2 Identity/value, encapsulation, state transitions, tell-don't-ask and information hiding.
- 4.1.3 Responsibility assignment, collaboration, cohesion/coupling and dependency direction.
- 4.1.4 Composition/inheritance, interface segregation, substitutability and behavioral contracts.
- 4.1.5 SOLID, dependency inversion vs injection, design smells and change-impact analysis.
- 4.1.6 Resource ownership and external-calendar port with failure contracts.

**FacilityFlow evolution:** Refactor booking core into justified collaborating objects; define calendar port and test double, no HTTP dependency yet.

**Experiments and evidence:** Contrast god service, anemic vs behavior-rich design and simple alternative; use characterization tests and dependency diagrams.

**Failure analysis and alternatives:** Invariant scattered across callers, leaky abstraction, invalid substitution, transport leakage. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain invariant ownership; class-responsibility review; interview: unfamiliar model with changed requirement. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Before/after design and decision record. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Defend responsibilities and minimum useful abstractions; hand off to patterns. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 4.2 — Design patterns as responses to design forces

**Engineering question / purpose:** When is a pattern the simplest justified response to a recurring design force?

**Prerequisites:** 4.1. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 4.2.1 Problem, forces, naive baseline and evaluation; avoid naming pattern before problem.
- 4.2.2 Factory Method, Abstract Factory, Builder; construction invariants and alternatives.
- 4.2.3 Strategy, State, Template Method and Command; variation, transitions and composition.
- 4.2.4 Adapter, Facade, Decorator, Composite; contract adaptation, layering and object trees.
- 4.2.5 Observer, Repository and Unit of Work concepts; event ownership, persistence boundary and later implementation limits.
- 4.2.6 Compare, combine or remove patterns; testability and change cost.

**FacilityFlow evolution:** Justified cancellation policy, state behavior and calendar adapter boundary; patterns only when forces demonstrate benefit.

**Experiments and evidence:** Implement naive and selected alternatives in bounded examples; apply change request; compare impact and tests.

**Failure analysis and alternatives:** Factory explosion, service locator, fragile inheritance, implicit observer ordering, premature repository abstraction. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain forces before pattern name; interview: improve conditional-heavy code or reject pattern; review alternatives. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Pattern decision case study. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Implement and defend patterns with evidence, not pattern counts; hand off to complete LLD. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 4.3 — Complete low-level design and object collaboration

**Engineering question / purpose:** How does a feature progress from ambiguous requirements to verified object interactions?

**Prerequisites:** 4.1–4.2, 3.1. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 4.3.1 Clarification, actors, functional/nonfunctional constraints, acceptance scenarios and edge cases.
- 4.3.2 Invariants, state model, pre/postconditions and explicit failure contracts.
- 4.3.3 Class/API design, dependencies, ownership and testability.
- 4.3.4 UML class/sequence/state diagrams, interaction paths, alternatives and change-impact reasoning.
- 4.3.5 Concurrent modification, resource lifetime, error translation and policy variation.
- 4.3.6 Implement, verify and review reservation modification; timed unfamiliar LLD separately.

**FacilityFlow evolution:** Complete modification workflow (reschedule/cancel policies, calendar port, audit) without unjustified framework layers.

**Experiments and evidence:** Trace legal and illegal transitions, competing modifications and change requests; verify against contracts and diagrams.

**Failure analysis and alternatives:** Conflicting object responsibilities, unsafe state change, hidden dependencies, ambiguity in reschedule semantics. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Five-minute design defense; timed 45–60 min unfamiliar LLD with follow-up; simulate design review. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Complete LLD package with tests/ADRs. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Deliver implementable design, handle changed constraint and demonstrate correctness. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 4.4 — Refactoring, code smells and design evolution

**Engineering question / purpose:** How can design improve while required behavior remains stable?

**Prerequisites:** 4.1–4.3. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 4.4.1 Identify smells, technical debt and characterization tests.
- 4.4.2 Extract/move/rename, simplify conditionals, encapsulate collection/state, replace inheritance with composition where justified.
- 4.4.3 Dependency cycles, abstraction debt, speculative generality and API compatibility.
- 4.4.4 Refactor resource/client ownership and preserve error semantics.
- 4.4.5 Incremental migration, review, rollback and when not to refactor.

**FacilityFlow evolution:** Refactor selected difficult FacilityFlow flow with behavior baseline; preserve experiments and public contracts.

**Experiments and evidence:** Run before/after characterization and regression; inject change request and compare affected files/behavior.

**Failure analysis and alternatives:** Unintended behavioral change, lost exception cause, resource lifetime regression and excessive interfaces. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** PR walkthrough and objections; interview: refactor unfamiliar code without breaking contract. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Before/after refactoring dossier. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Demonstrate behavior preservation and justify scope; handoff to modular boundaries. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 4.5 — Modularity, application architecture and evolutionary boundaries

**Engineering question / purpose:** How should one deployable remain cohesive and evolvable as features grow?

**Prerequisites:** 4.1–4.4. **Technical effort:** 25–40 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 4.5.1 Package-by-feature vs layer, module API, dependency direction and compile-time boundaries.
- 4.5.2 Ports/adapters, application orchestration, domain policies and infrastructure adapters; compare simpler alternatives.
- 4.5.3 Transaction boundary preview, dependency cycles, module communication, explicit extension points and events.
- 4.5.4 Enforce structural contracts with build/module/architecture tests; ADRs and migration triggers.
- 4.5.5 Review error models, resource ownership and change propagation across booking/catalog/access/calendar.

**FacilityFlow evolution:** Establish modular-monolith boundaries only after observed design forces; no microservices; package layout subject to actual baseline.

**Experiments and evidence:** Architecture dependency checks, replace test adapter, simulate feature addition and inspect coupling.

**Failure analysis and alternatives:** Framework/domain leakage, shared mutable state, circular modules, unnecessary architecture layers. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Defend modularity vs simpler package structure; interview: design change-impact boundary. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Module architecture diagram and decision log. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Demonstrate bounded dependencies and safe evolution; Course 2 owns service decomposition and DDD architecture. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 4 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 5 — Spring Framework and Spring Boot internal execution

**Engineering outcome:** Trace container construction, interception, configuration and lifecycle rather than memorizing annotations.

#### Cluster 5.1 — Spring IoC container, dependency injection and bean lifecycle

**Engineering question / purpose:** How does Spring build and manage the object graph?

**Prerequisites:** 2.1, 4.1–4.5. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 5.1.1 BeanFactory, ApplicationContext, definitions, configuration classes, scanning and registration.
- 5.1.2 Dependency resolution, constructors, qualifiers, primary, optional/lazy injection and circular references.
- 5.1.3 Bean scopes, singleton vs thread-safe, scope proxies and lifecycle ownership.
- 5.1.4 BeanFactoryPostProcessor, BeanPostProcessor, initialization/destruction callbacks, aware interfaces and ordering.
- 5.1.5 Configuration class proxying and conditions overview, context hierarchy and test context.
- 5.1.6 Reusable client bean/resource lifecycle with stub or minimal JDK transport; defer full HTTP client depth.

**FacilityFlow evolution:** Adopt Spring for previously verified Java objects; manage calendar adapter/config resources without changing domain invariants.

**Experiments and evidence:** Trace actual bean creation/order and type, compare constructor/manual wiring, close context; reproduce ambiguity/scope/cycle failures.

**Failure analysis and alternatives:** Early access, accidental singleton mutable state, bean lifecycle leak, annotation misconceptions. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain bean creation end-to-end; review configuration; interview: resolve circular dependency and scope problem. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Bean lifecycle investigation. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Trace graph and ownership; hand off to proxies. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 5.2 — Spring proxies, AOP and method interception

**Engineering question / purpose:** Which method calls are intercepted, and why do others bypass advice?

**Prerequisites:** 2.1, 5.1. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 5.2.1 JDK interface proxies vs class-based proxies, dynamic dispatch and method eligibility.
- 5.2.2 Advice, join points, pointcuts, advisor chain and ordering.
- 5.2.3 Self-invocation, final/private methods, proxy identity and target references.
- 5.2.4 Cross-cutting instrumentation, exception propagation and context boundaries.
- 5.2.5 Proxy inspection, source tracing and tests; prepare transaction and security interception.

**FacilityFlow evolution:** Add small meaningful instrumentation/interception lab; avoid implementing transaction semantics before 6.5.

**Experiments and evidence:** Compare direct and proxied invocation, nested calls, advice order and exceptions; inspect real proxy type.

**Failure analysis and alternatives:** Self-invocation bypass, unexpected advice ordering, class/interface mismatch and lost error context. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Draw actual call path; PR review; interview: predict interception for unfamiliar code. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Proxy behavior case study. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Identify boundaries and verify actual behavior; hand off to Boot/transactions. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 5.3 — Spring Boot startup, auto-configuration and configuration systems

**Engineering question / purpose:** How does Boot select runtime components and configuration?

**Prerequisites:** 5.1–5.2. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 5.3.1 SpringApplication, environment, context selection, startup events and application runners.
- 5.3.2 Starters, dependency management, auto-configuration imports, condition evaluation and back-off.
- 5.3.3 Property sources/precedence, profiles, configuration binding, validation and secrets handling.
- 5.3.4 Embedded server selection/binding, client endpoint and timeout properties; configuration vs established connection.
- 5.3.5 Startup diagnostics, failure analyzers, condition reports and test overrides.
- 5.3.6 Version compatibility and safe upgrade preview.

**FacilityFlow evolution:** Initialize Boot application on verified compatible version; validate settings and keep project source independently runnable.

**Experiments and evidence:** Trace startup/config selection; override beans/properties; reproduce missing config/port conflict; verify no secret disclosure.

**Failure analysis and alternatives:** Wrong profile, unexpected auto-config, missing bean, invalid bind and misleading startup readiness. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain why component selected; interview: startup diagnosis; configuration ADR. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Auto-configuration investigation. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Explain selection with actual report; hand off to extension mechanisms. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 5.4 — Spring application architecture and extension mechanisms

**Engineering question / purpose:** How do we extend Spring without obscuring dependencies or lifecycle?

**Prerequisites:** 4.5, 5.1–5.3. **Technical effort:** 25–35 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 5.4.1 Module-oriented configuration, scanning limits and explicit bean boundaries.
- 5.4.2 Application events, listener ordering, synchronous/asynchronous dispatch and failure behavior; transaction events deferred.
- 5.4.3 Conditional components, customizers, extension points and reusable configuration.
- 5.4.4 Client/adapter lifecycle ownership, context propagation and cleanup.
- 5.4.5 Architectural tests, extension review and version-aware source inspection.

**FacilityFlow evolution:** Organize module configuration and external-calendar adapter lifecycle; explicit events only if justified.

**Experiments and evidence:** Compare direct collaboration vs events, test context close, extension override and dependency checks.

**Failure analysis and alternatives:** Hidden event ordering, overly broad scanning, unmanaged resources and framework coupling. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain extension choice; design review; interview: identify lifecycle and event failure risk. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Spring module configuration case study. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Defend framework boundary; hand off to HTTP execution. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 5 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 6 — HTTP, outbound communication, relational persistence and transaction correctness

**Engineering outcome:** Trace complete application requests and prove database-backed correctness; compare execution models without changing business semantics.

#### Cluster 6.1 — Embedded servers, servlet execution and Spring MVC

**Engineering question / purpose:** How does an accepted connection become a Spring MVC request and response?

**Prerequisites:** 1.4, 3.2–3.4, 5.3–5.4. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 6.1.1 HTTP methods/status/headers/body, framing, HTTP/1.1 persistence, HTTP/2 streams and multiplexing concepts, TLS boundary and connection/request distinction.
- 6.1.2 Embedded servlet container connectors, acceptor/poller/worker architecture (implementation-specific), parsing and dispatch.
- 6.1.3 Servlet lifecycle, filters, security-chain preview, DispatcherServlet, HandlerMapping/Adapter, argument resolution and interceptors.
- 6.1.4 DTOs, validation, content negotiation, serialization/deserialization, exception translation and consistent error responses.
- 6.1.5 Async MVC, streaming, request completion, client disconnect, slow body/consumer, server request timeout and cleanup.
- 6.1.6 Resource relationships: connections, active requests, workers, queues, outbound and DB pools; HTTP contract evolution.

**FacilityFlow evolution:** Expose booking/catalog/availability APIs; preserve framework-free core; use in-memory adapter until persistence cluster.

**Experiments and evidence:** Trace request with server/application instrumentation; test validation/serialization, slow client, worker saturation and disconnect using local controlled workload.

**Failure analysis and alternatives:** Blocked workers at low CPU, body parsing failure, premature response, resource leak and status mismatch. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain full inbound execution path; interview: distinguish connection from request thread; review API contract. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** End-to-end MVC request trace. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Trace actual connector/dispatch behavior and verify API contracts; hand off to clients. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 6.2 — Java HTTP clients, outbound communication, TLS and resource management

**Engineering question / purpose:** What does a Java/Spring client do between invocation and response consumption?

**Prerequisites:** 1.4, 3.2–3.4, 5.1, 6.1. **Technical effort:** 40–60 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 6.2.1 DNS/cache, TCP/TLS establishment, HTTP/1.1 reuse, HTTP/2 streams, request/response bodies and streaming.
- 6.2.2 java.net.http.HttpClient send/sendAsync, executors, publishers/handlers, version, redirects, lifecycle and implementation-specific pooling.
- 6.2.3 RestClient, underlying request factories, message converters, error translation; legacy RestTemplate maintenance.
- 6.2.4 WebClient introduction: publisher, subscription, connector, response consumption and cancellation; full Reactor in 6.6.
- 6.2.5 Pools: connection vs stream capacity, acquire queues, sizing, eviction/stale reuse, leak and client ownership; transport-specific semantics.
- 6.2.6 Connect/acquire/response/read/request deadline/TLS handshake timeouts, DNS limits, cancellation/interrupt and cleanup; timeout != remote non-execution.
- 6.2.7 JSSE, SSLContext, key/trust stores, chain/hostname validation, mTLS concept, certificate failures and safe debugging.
- 6.2.8 HTTP error/body limits, client metrics, reusable configuration and failure tests.

**FacilityFlow evolution:** Introduce controlled local calendar HTTP test server, selected JDK/RestClient adapters and introductory WebClient sample; no required extra deployed microservice.

**Experiments and evidence:** Compare reuse/new client, delayed headers/body, pool contention, cancel, invalid cert, abrupt disconnect and stale destination; capture client/pool metrics and actual exception chains.

**Failure analysis and alternatives:** Pool acquisition vs connect timeout confusion, unread body, trust bypass, repeated client construction, timeout propagation. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Trace outbound stages and resource cleanup; interview: distinguish timeout stages and client alternatives; present measured comparison. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** HTTP client and TLS/pool failure lab. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Explain client-specific semantics, prove cleanup and state ambiguity; architecture retry policy belongs to Course 2. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 6.3 — JDBC, DataSource and database resource management

**Engineering question / purpose:** How does Java acquire, use and release relational database resources?

**Prerequisites:** 6.1, 3.2, 1.1. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 6.3.1 Relational basics, schema, keys, constraints, SQL CRUD/join and parameter binding; PostgreSQL setup and migration basics just in time.
- 6.3.2 JDBC driver, DataSource, Connection, PreparedStatement, ResultSet, fetch/batch and cleanup; autocommit.
- 6.3.3 HikariCP lifecycle, sizing/acquisition, idle/max lifetime, connection validation and leak diagnostics.
- 6.3.4 Query execution vs acquisition waiting, SQL exceptions, transaction association and resource holding.
- 6.3.5 Repository adapter, mapping, integration tests with actual PostgreSQL and deterministic fixtures.

**FacilityFlow evolution:** Replace selected in-memory repository with PostgreSQL-backed JDBC; use versioned schema and Testcontainers when available; retain reference for comparison.

**Experiments and evidence:** Run real DB integration, slow query vs small-pool contention, leak/failure cleanup, parameterized queries; collect pool/SQL evidence.

**Failure analysis and alternatives:** Connection leak, SQL injection via concatenation, acquisition failure, timeout and incorrect autocommit. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain JDBC resource lifecycle; interview: differentiate pool wait and query delay; review data access. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** JDBC/pool diagnostic case study. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Verify real database behavior and cleanup; hand off to ORM and transaction boundaries. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 6.4 — JPA, Hibernate, Spring Data and persistence context behavior

**Engineering question / purpose:** How does object state become SQL, and where do abstractions hide cost?

**Prerequisites:** 1.1–1.2, 6.3, 5.2. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 6.4.1 Entity lifecycle, identifiers, mapping/value types, persistence context and identity map.
- 6.4.2 Dirty checking, flush modes, write-behind, generated SQL and transaction interaction.
- 6.4.3 Associations, cascade, orphan removal, fetch strategies, lazy loading, N+1 and pagination pitfalls.
- 6.4.4 Entity equality/proxies, detached entities, merge, optimistic versioning and lock modes.
- 6.4.5 Spring Data repository/query derivation, projections, JPQL/native SQL, specifications where justified.
- 6.4.6 Batch operations, first/second-level cache concepts, open-session boundaries and JDBC/JPA comparison.

**FacilityFlow evolution:** Add selective JPA repository implementations; keep business contracts and baseline JDBC comparisons.

**Experiments and evidence:** Observe SQL/query counts, flush and detach behavior, N+1 and batching; measure round trips/connection holding under equivalent workloads.

**Failure analysis and alternatives:** LazyInitializationException, accidental flush, wrong cascade, stale entity, N+1 and incorrect equality. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain persistence context→flush→SQL; interview: diagnose N+1 and detached behavior; ORM review. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** JPA vs JDBC behavior report. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Predict and verify SQL effects; hand off to transactions. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 6.5 — Spring transactions, database concurrency and invariant enforcement

**Engineering question / purpose:** How can an invariant survive concurrent requests and multiple application instances?

**Prerequisites:** 3.1, 5.2, 6.3–6.4. **Technical effort:** 45–65 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 6.5.1 Atomic business operations, ACID, transaction managers, resource binding and proxy interception.
- 6.5.2 Propagation REQUIRED/REQUIRES_NEW/NESTED where supported, rollback rules, exception behavior, self-invocation and transaction events.
- 6.5.3 PostgreSQL MVCC, snapshots, isolation anomalies, read committed/repeatable read/serializable differences, lock behavior.
- 6.5.4 Optimistic/pessimistic locking, uniqueness/exclusion constraints, deadlocks, serialization failures and bounded retry mechanics when policy permits.
- 6.5.5 Enforce active same-resource interval non-overlap with PostgreSQL exclusion constraint or justified proven alternative; distinguish availability checks from guarantees.
- 6.5.6 Slow outbound calls inside transactions, connection/lock holding, side effect boundaries and failure ambiguity.
- 6.5.7 Multi-instance coordinated tests, migration of local guard and verification of error mapping.

**FacilityFlow evolution:** Promote DB-backed overlap invariant to correctness authority; retire temporary local guard as multi-instance protection; test reschedule/cancel transitions.

**Experiments and evidence:** Race independent transactions/application instances, reproduce read-then-write failure, lock wait/deadlock, rollback/self-invocation and slow HTTP in transaction; inspect SQLSTATE, locks, pool metrics and results.

**Failure analysis and alternatives:** Overlapping bookings, lost updates, unexpected rollback, deadlock, transaction-too-long and remote side-effect ambiguity. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain why @Transactional alone is insufficient; defend invariant mechanism; interview: unfamiliar transaction race. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Verified transaction correctness case study; no claim of production deployment. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Prove with database guarantees and adversarial tests; Course 2 owns distributed transaction architecture. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 6.6 — Reactive networking, Reactor and Spring WebFlux

**Engineering question / purpose:** When does reactive execution help, and what constraints remain?

**Prerequisites:** 3.4, 6.1–6.2, 6.3–6.5. **Technical effort:** 40–60 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 6.6.1 Reactive Streams publisher/subscriber/subscription/demand, cold/hot, Mono/Flux, signals, laziness and operator semantics.
- 6.6.2 Reactor scheduling, publishOn/subscribeOn, event loops, context, error handling, cancellation and resource operators.
- 6.6.3 Reactor Netty connector, channels, pools, backpressure, bounded buffers, WebClient streaming and body lifecycle.
- 6.6.4 WebFlux request pipeline, codecs, annotated/functional routing, streaming and cancellation.
- 6.6.5 Blocking JDBC vs reactive execution, bounded offload and R2DBC/reactive transaction context concepts; avoid forced rewrite.
- 6.6.6 Compare MVC platform/virtual threads vs WebFlux with controlled same behavior, workload and downstream constraints.
- 6.6.7 Test publishers with StepVerifier/virtual time where suitable; distinguish simulated from real I/O.

**FacilityFlow evolution:** Isolated WebFlux variant or experimental endpoint using same business contract and controlled calendar server; preserve MVC reference and database correctness.

**Experiments and evidence:** Measure CPU, event-loop lag, memory, throughput, percentiles and cancellation under I/O, CPU and blocking workloads; demonstrate blocking event-loop failure.

**Failure analysis and alternatives:** Unbounded buffering, blocking event loop, missing subscription, context loss, error swallowing and body leak. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain reactive demand and thread scheduling; interview: identify blocking pipeline issue; defend model choice. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Comparable MVC/WebFlux execution report. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Demonstrate model selection without universal speed claim; retain transport semantics from 6.2. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 6.7 — Relational query engineering, schema evolution and persistence performance

**Engineering question / purpose:** How do schema, query plans and migrations affect correctness and latency?

**Prerequisites:** 6.3–6.5. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 6.7.1 Relational integrity, normalization trade-offs, keys, constraints and mapping decisions.
- 6.7.2 SQL joins, grouping, window functions, pagination/keyset, indexes and selectivity.
- 6.7.3 PostgreSQL EXPLAIN/ANALYZE, statistics, query plans, MVCC bloat/vacuum concepts and lock observation.
- 6.7.4 Versioned migrations, backward-compatible schema evolution, expand/contract and rollback limitations.
- 6.7.5 Batch writes, query plans under realistic distributions, resource holding and regression tests.

**FacilityFlow evolution:** Add justified indexes and versioned schema changes for catalog/booking query; preserve exclusion invariant and compatibility.

**Experiments and evidence:** Compare plans and actual timings on controlled cardinality; test migration against prior schema/data; use safe nonproduction EXPLAIN ANALYZE.

**Failure analysis and alternatives:** Missing/unused index, offset degradation, blocking migration, stale estimates, constraint regression. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain query plan and migration risk; interview: choose index under explicit workload; review schema PR. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Query/migration case study with dataset and plan evidence. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Defend query and migration trade-offs without conflating app query engineering with DBA/platform operations. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 6 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 7 — Application security, testing and correctness assurance

**Engineering outcome:** Enforce trust boundaries and establish reproducible evidence; test adversarial behavior throughout, deepen here.

#### Cluster 7.1 — Spring Security execution and authentication

**Engineering question / purpose:** How is identity established and propagated through Java/Spring execution?

**Prerequisites:** 5.2, 6.1, 6.2. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 7.1.1 FilterChainProxy, SecurityFilterChain matching/order, authentication entry points and context lifecycle.
- 7.1.2 AuthenticationManager/providers, principal and credentials, password hashing/storage.
- 7.1.3 Session/cookie vs bearer token, OAuth2/OIDC conceptual distinctions, resource server JWT validation and token failure semantics.
- 7.1.4 SecurityContextHolder, thread/async/reactive context differences and cleanup.
- 7.1.5 TLS termination boundary, authentication vs authorization, filter diagnostics and negative tests.

**FacilityFlow evolution:** Add authenticated staff/customer access with safe local test identity configuration; no credential leaks.

**Experiments and evidence:** Trace real filter chains, invalid/expired token, missing auth, context behavior and session handling.

**Failure analysis and alternatives:** Wrong chain order, token validation mistakes, context leakage and misleading status. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Trace authenticated request; interview: diagnose filter-chain failure; security configuration review. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Authentication execution case study. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Verify positive/negative identity cases; handoff authorization. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 7.2 — Authorization, tenant isolation and application security

**Engineering question / purpose:** How do we prevent authorized identities from accessing unauthorized resources?

**Prerequisites:** 7.1, 6.3–6.5. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 7.2.1 Role/permission/ownership model, least privilege and deny-by-default.
- 7.2.2 Endpoint and method security interception, service boundary checks and self-invocation risks.
- 7.2.3 Tenant-scoped queries, ownership and IDOR/BOLA; invariant interactions.
- 7.2.4 Input validation, secure error mapping, sensitive data and logging, outbound credentials/TLS configuration.
- 7.2.5 Adversarial matrix across endpoint/service/data paths and authorization change review.

**FacilityFlow evolution:** Introduce tenant/resource ownership and permission checks; re-evaluate DB invariant scope if tenant identity affects resource identity.

**Experiments and evidence:** Run cross-tenant and privilege tests including direct service paths, credential/log redaction and exception mapping.

**Failure analysis and alternatives:** IDOR, confused deputy, missing service check, tenant filter bypass and sensitive output. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain authenticated vs authorized; interview: inspect insecure endpoint/service; communicate finding and mitigation. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Tenant isolation case study with redacted tests. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Prove authorization on required paths and document residual risk. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 7.3 — Testing architecture, determinism and correctness

**Engineering question / purpose:** What evidence supports trust in application behavior and what remains unproven?

**Prerequisites:** 1.5 plus Phases 3–7.2; testing used throughout. **Technical effort:** 45–65 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 7.3.1 Risk-based test boundaries, unit/component/integration/end-to-end and contract tests.
- 7.3.2 JUnit lifecycle, parameterized tests, fixtures, Mockito/test doubles, state vs interaction and overmocking.
- 7.3.3 Spring test contexts/slices, MVC/WebFlux/security tests and test isolation.
- 7.3.4 Real PostgreSQL/Testcontainers, transaction test masking, migrations and multi-instance tests.
- 7.3.5 Deterministic clocks, barriers, concurrency tests and repeatability; property/state-machine/mutation testing.
- 7.3.6 Local transport fault injection: refused/reset/EOF, DNS, delayed headers/body, connect/acquire timeout, TLS, cancellation and shutdown; use appropriate harness, not all possible with mock HTTP.
- 7.3.7 Flakiness, coverage vs confidence, negative tests, regression gates and evidence quality.

**FacilityFlow evolution:** Consolidate layered regression suite; preserve each earlier meaningful failure and evidence.

**Experiments and evidence:** Reproduce representative defects, show tests fail before fix, verify isolation and negative cases; mark unavailable environment checks blocked.

**Failure analysis and alternatives:** Mock-heavy false confidence, flaky sleep, hidden rollback, accidental external dependency and missing transport realism. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain test catches/doesn't catch; interview: design test strategy; review PR evidence. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Layered test strategy and demonstrated defect detection. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Map important risks to tests and distinguish observed behavior from proof. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 7.4 — Secure application engineering and dependency risk

**Engineering question / purpose:** How do we reduce application attack surface beyond authentication and authorization?

**Prerequisites:** 6.1–6.2, 7.1–7.3. **Technical effort:** 25–40 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 7.4.1 Application threat modeling, assets/trust boundaries, abuse cases and input limits.
- 7.4.2 Injection, unsafe deserialization, path traversal, SSRF and outbound endpoint validation; safe local examples.
- 7.4.3 Browser-facing risks: CSRF, CORS, cookie flags, security headers and XSS boundary; distinguish CORS from authorization.
- 7.4.4 Secrets/config handling, cryptographic API misuse, safe password hashing and certificate validation.
- 7.4.5 Dependency vulnerabilities, SBOM concepts, update triage, security regression tests and coordinated remediation.

**FacilityFlow evolution:** Harden FacilityFlow input/headers, outbound client restrictions and dependency hygiene where relevant; no offensive public targets.

**Experiments and evidence:** Use benign local adversarial fixtures and dependency audit evidence; verify negative controls and safe logs.

**Failure analysis and alternatives:** Injection, unrestricted URL, CSRF misconfiguration, unbounded input, leaking secrets and vulnerable dependency assumptions. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain risk, evidence, impact and remediation; interview: review threat scenario; security review. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Redacted threat model and verified mitigation candidate. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Demonstrate safe controls and communicate limitations; infrastructure security belongs to Course 3. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 7 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 8 — Performance, resource saturation and production diagnostics

**Engineering outcome:** Identify actual bottlenecks with repeatable measurement and explain incidents causally.

#### Cluster 8.1 — Application performance measurement and profiling

**Engineering question / purpose:** How can we measure application behavior without misleading ourselves?

**Prerequisites:** 2.2–2.4, 3, 6, 7.3. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 8.1.1 Workload definition, dataset, arrival vs concurrency model, baseline and controlled variables.
- 8.1.2 Throughput, response time, percentiles/tail latency, warm-up, repeatability and coordinated omission.
- 8.1.3 JFR/JMC, CPU/allocation profiling, GC and elapsed vs CPU time.
- 8.1.4 DNS/TCP/TLS overhead, connection reuse, acquire/queue/remote/receive latency decomposition; overlapping stages.
- 8.1.5 Serialization, buffering, streaming, payload limits and memory/GC effects.
- 8.1.6 Compare models and implementations, uncertainty, regression thresholds and reproducible report.

**FacilityFlow evolution:** Instrument stable booking/availability workloads and controlled calendar dependency; measure before tuning.

**Experiments and evidence:** Compare reuse, payload, streaming and execution model under equal business behavior; report raw distributions, system/JDK/config and repetitions.

**Failure analysis and alternatives:** Cold bias, coordinated omission, optimizing non-bottleneck, unsupported causation and unrepresentative test. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Present benchmark methodology/result/limitation; interview: request missing evidence. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Performance report with verified conditions, not production claims. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Identify dominant component and validate improvement under representative controlled workload. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 8.2 — Resource saturation and production failure investigation

**Engineering question / purpose:** Which initiating mechanism explains a chain of latency and error symptoms?

**Prerequisites:** 8.1, 3, 6–7. **Technical effort:** 40–60 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 8.2.1 Request workers, executor queues, CPU vs waiting and thread dumps.
- 8.2.2 HTTP/database pool acquisition, connection holding, leaks and downstream slowness.
- 8.2.3 Lock contention, slow SQL, deadlocks and query evidence.
- 8.2.4 Heap/GC/native resource pressure and allocation/retention.
- 8.2.5 DNS/TLS/connect/read/reset/broken pipe, slow clients, disconnects and exception ambiguity.
- 8.2.6 Event-loop blocking, cancellation and streaming failure.
- 8.2.7 Timeline, competing hypotheses, discriminating experiment, mitigation, validation and residual uncertainty.

**FacilityFlow evolution:** Create isolated incident scenarios and runbooks; no intentional failure in default application profile.

**Experiments and evidence:** Stage comparable incidents (slow downstream, DB lock, CPU, heap, pool, event-loop); correlate stack/JFR/metrics/SQL/logs and focused OS diagnostics.

**Failure analysis and alternatives:** Misattributing secondary symptoms, unsafe production diagnostics, increasing pools blindly and incomplete correction. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Staged unfamiliar debugging mock; incident update and RCA with facts vs hypotheses. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Reproducible root-cause investigation. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Identify initiating cause from multiple observations and validate mitigation without unsupported claims. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 8.3 — Application observability and operational diagnostics

**Engineering question / purpose:** What evidence lets us reconstruct application execution under failure?

**Prerequisites:** 8.1–8.2, 5.4, 7.2; minimal instrumentation begins earlier. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 8.3.1 Structured logs, correlation IDs, MDC/context propagation and redaction.
- 8.3.2 Micrometer/Actuator, counters/gauges/timers/histograms, labels, cardinality and interpretation.
- 8.3.3 JVM, executor, server, HTTP client and DB pool metrics; acquisition/connection timings and error categories where supported.
- 8.3.4 Traces/spans, propagation and sampling; distinguish observed span from causal proof.
- 8.3.5 Health/readiness/liveness indicators and secure diagnostic endpoints.
- 8.3.6 Correlate timeline, metrics, logs, traces, thread dumps and focused OS tools; evidence gaps and runbook.

**FacilityFlow evolution:** Add secure application instrumentation and diagnostic views/runbooks; no cloud stack requirement.

**Experiments and evidence:** Demonstrate missing correlation, metric cardinality issue and misleading health; compare independent evidence under controlled fault.

**Failure analysis and alternatives:** Sensitive logs, misleading metric, missing spans, expensive labels and unhealthy dependency hidden. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain incident evidence to engineer and stakeholder; interview: design discriminating instrumentation. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Observability case study with sanitized artifacts. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Reconstruct causal behavior and state uncertainty; Course 3 owns platform observability operations. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 8.4 — Capacity reasoning, overload protection and performance regression

**Engineering question / purpose:** How do we bound application resource demand and validate capacity decisions?

**Prerequisites:** 3.2–3.4, 6.2–6.6, 8.1–8.3. **Technical effort:** 25–40 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 8.4.1 Arrival rate, service time, concurrency, queueing and Little's Law under explicit steady-state assumptions.
- 8.4.2 Bottleneck capacity, bounded queues/semaphores, admission control, pool interactions and rejection semantics.
- 8.4.3 Workload classes, tail latency, backpressure vs buffering, cancellation and resource fairness.
- 8.4.4 Tune one variable at a time, regression thresholds, soak/stress/spike tests and safe workload budgets.
- 8.4.5 Decision record: throughput, latency, cost, correctness and operational complexity; cross-reference distributed budgets.

**FacilityFlow evolution:** Introduce justified application-level bounds for selected workloads; no distributed resilience architecture mandate.

**Experiments and evidence:** Vary controlled arrival, worker/pool size and downstream latency; measure saturation knee, errors, memory and p95/p99; check correctness during overload.

**Failure analysis and alternatives:** Queue blowup, overload feedback, starvation, misleading averages and throughput gain at correctness cost. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Defend capacity decision with data; interview: constrained sizing problem; present trade-offs. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Capacity/overload investigation. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Explain limits, validate regression and state extrapolation risks. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 8 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

### Phase 9 — Build lifecycle, runtime evolution and Staff-level engineering

**Engineering outcome:** Safely build, start, stop, upgrade and defend a mature Java/Spring application.

#### Cluster 9.1 — Maven, dependencies and reproducible application builds

**Engineering question / purpose:** How do build and dependency decisions determine executable artifacts?

**Prerequisites:** 1.5, established app. **Technical effort:** 25–40 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 9.1.1 Maven lifecycle, scopes, reactor, plugins, profiles and wrapper/toolchains.
- 9.1.2 Dependency mediation, BOMs, transitive conflicts, exclusions, dependency tree and classpath.
- 9.1.3 Multi-module build boundaries, compiler/test plugins, unit vs integration execution and fail-fast gates.
- 9.1.4 Reproducible artifacts, version pinning, provenance/SBOM and safe dependency upgrades.
- 9.1.5 Compare HTTP/server dependencies and diagnose linkage/build failures; CI interface not full platform pipeline.

**FacilityFlow evolution:** Harden root build and dependency policies, preserving all test/lab modules.

**Experiments and evidence:** Clean checkout build, inspect dependency tree and plugin execution, controlled mismatch and regression verification.

**Failure analysis and alternatives:** Version conflict, skipped integration tests, non-reproducible environment and unsafe exclusion. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Explain dependency conflict and PR; interview: Maven diagnosis. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Reproducible build/dependency analysis. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Produce repeatable build and explain dependencies; handoff lifecycle. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 9.2 — Startup, shutdown, configuration and runtime lifecycle

**Engineering question / purpose:** How does the application become ready and terminate while work is active?

**Prerequisites:** 3.2, 5.3–5.4, 6, 8.3. **Technical effort:** 30–45 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 9.2.1 Startup ordering, port binding, configuration validation and lazy/eager dependencies.
- 9.2.2 Readiness/liveness semantics, lifecycle phases and traffic acceptance.
- 9.2.3 In-flight servlet/reactive requests, tasks, client connections and DB transactions; cancellation vs completion.
- 9.2.4 Close clients/pools/streams/executors in justified order; graceful shutdown time bounds.
- 9.2.5 Client disconnects, slow clients/downstream, interrupted transactions and partial failure; no promise of universal remote cancellation.
- 9.2.6 Lifecycle tests, shutdown evidence and operational handoff.

**FacilityFlow evolution:** Implement verified readiness/shutdown behavior under active bookings/calendar calls, with bounded lab process ownership.

**Experiments and evidence:** Start/stop app with in-flight work; record timestamps, exit, connection/task state and DB outcomes; distinguish graceful and forced termination.

**Failure analysis and alternatives:** Port conflict, premature readiness, abandoned task, resource leak, lost response or interrupted transaction. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Trace shutdown; operational readiness review; interview: diagnose termination defect. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Lifecycle correctness investigation. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Demonstrate actual guarantees/limits; infrastructure draining belongs to Course 3. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

#### Cluster 9.3 — Java/Spring modernization and Staff-level engineering review

**Engineering question / purpose:** How do we evolve an application safely under version, design and operational constraints?

**Prerequisites:** All prior clusters. **Technical effort:** 35–50 hours.

**Internal learning scope (derive chapters and parts at blueprint time):**
- 9.3.1 Compatibility (source/binary/behavioral), JDK/Spring upgrade and preview/deprecation status verified at execution.
- 9.3.2 Dependency/API migration, proxy/client/TLS/timeouts/virtual-thread behavior changes and regression assessment.
- 9.3.3 Technical debt, architecture fitness, ADR reconsideration, migration sequencing and rollback.
- 9.3.4 Code/design/security/performance review and evidence-driven change proposal.
- 9.3.5 Integrated capstone: unfamiliar requirement, implementation, correctness, failure diagnosis, measurement and communication.
- 9.3.6 Transfer to unfamiliar Java/Spring domain, portfolio claim audit and independent assessment.

**FacilityFlow evolution:** Perform bounded modernization and capstone; preserve pre-upgrade checkpoint and compatibility evidence; no architecture rewrite for fashion.

**Experiments and evidence:** Run baseline vs upgraded regression, selected network/concurrency/lifecycle workloads and review unresolved risks.

**Failure analysis and alternatives:** Changed defaults, dependency incompatibility, silent behavior change, unsupported performance claims. Compare at least two plausible designs or diagnostic hypotheses where meaningful; document assumptions and negative evidence.

**Technical explanation, interview and engineering communication:** Full project walkthrough, mock Java/debugging/LLD interview and Staff review; defend uncertainties. Use a 3–5 minute unscripted explanation and one or two unfamiliar follow-ups after learning; withhold full answer until attempt.

**Portfolio candidate:** Final FacilityFlow technical case study and selected verified artifacts. Classify raw evidence as private; public/technical-writing/LinkedIn eligibility only after technical and privacy review.

**Mastery and handoff:** Demonstrate technical transfer and evidence-based judgment; continued practice, not guarantee of employment or Staff title. Assess technical, project, communication and interview dimensions independently; record remaining weaknesses.

**Phase 9 gate:** Verify required project checkpoint and traceability for every cluster; solve a new scenario spanning the phase, explain mechanism and evidence without notes, defend alternatives, answer follow-ups and record independent scores. No human mastery claim without learner performance.

## 7. Project evolution and milestone acceptance

| Milestone (planned) | FacilityFlow evolution | Required acceptance evidence / walkthrough |
|---|---|---|
| Phase 0 | Academy foundation and repository governance, not application implementation | Reviewed roadmap, contracts, registry and verified desktop academy foundation when separately authorized |
| P1 Java core | Minimal build, value types, catalog, outcomes, socket lab and repeatable tests | Interval boundaries, object contracts, TCP framing and cleanup |
| P2 JVM | Bytecode, class loading, memory/profiling and native-resource labs | Actual diagnostic outputs, method and limitations |
| P3 concurrent core | Local invariant guard, bounded executors, virtual/NIO variants | Adversarial concurrency tests, model comparison, no multi-instance correctness claim |
| P4 LLD | Modification/cancellation policies, refactoring, module and adapter boundaries | Characterization tests, class/sequence diagrams, ADR and change scenario |
| P5 Spring | Managed components, proxies, Boot configuration | Startup/bean/proxy traces, context close and regression |
| P6 web/data | MVC APIs, controlled calendar client, PostgreSQL/JPA, DB invariant, reactive experiment, migrations | End-to-end request, timeout/pool/TLS evidence, multi-instance transaction tests, comparative SQL/HTTP evidence |
| P7 security/testing | Authentication, authorization, tenant isolation, adversarial controls and regression | Negative tests, actual database/network fixtures, threat and risk map |
| P8 performance | Reproducible workload, incidents, observability, capacity bounds | Raw measurements, causal diagnosis, verified mitigation and limitations |
| P9 lifecycle | Build hardening, readiness/shutdown, modernization and capstone | Clean build, lifecycle tests, baseline vs upgrade, project defense and transfer |

For each milestone record exact source/test artifacts, expected and actual behavior, known limitations and next baseline. Every step inherits the same project, not disposable unrelated applications. Isolated network/JVM/concurrency labs and coding exercises may live in bounded lab/test modules, not production architecture. Planned paths and classes in this roadmap are conceptual until actual implementation inspection.

## 8. Technical communication, interview and learning contract

Per meaningful part: A technical foundation (full causal mechanics); B project evolution (actual baseline, justified changes or explicit no-change); C experiment/evidence (hypothesis→prediction→setup→controlled variables→observed result→interpretation/limitations); D failure analysis (symptoms→competing hypotheses→discriminating evidence→correction→validation); E 3–5 minute technical English explanation; F 2–3 selected interview questions; G realistic PR/design/security/incident communication where appropriate; H evidence/portfolio candidate where meaningful; I independent mastery rubric; J exact handoff. Combine optional elements for trivial parts; no shallow repetition. Teaching document must retain all technical depth and explicitly label models vs measurements. Use meaningful visuals (sequence/state, thread timeline, buffers, resource/pool graphs, code traces) only when they reduce cognitive friction. Interactive simulator requires declared assumptions, state/controls, prediction, visible output, interpretation, edge cases, limitations and verification. Not every mechanism needs an interactive widget.

Explanation progression: definition → mechanism → application to exact code → failure and evidence → trade-off. Train spontaneous structure (answer, mechanism, example, failure/trade-off), clarify question, state assumptions, recover from word gaps, express uncertainty. Separate technical accuracy, structure, clarity, audience adaptation, follow-up response and spoken comprehensibility; accent alone not a defect. Spoken proficiency unassessed if only written transcript available.

Interview progression: explain concept → mechanism → code prediction → implementation → failure investigation → trade-offs → unfamiliar transfer. Questions must use studied prerequisites. Give expected reasoning criteria and staged clues, not full model answer before attempt. Code questions: reason before execution; distinguish language contract from version-specific observed implementation. Project walkthrough: problem, requirements, invariants, design alternatives, exact implemented state, tests, failures, evidence, limitations and next steps. Distinguish actual professional work (only learner-confirmed and confidentiality-safe), learning project, controlled experiment, hypothetical recommendation. No fabricated production incidents or metrics. Technical communication at milestones includes PR review, LLD defense, JVM investigation, transaction/security review, benchmark report, incident update/RCA and modernization review. Adapt to peer engineer vs stakeholder; concise impact statement followed by evidence.

## 9. Bounded coding and LLD interview companion strand

Java Collections are not complete algorithm preparation. This strand is additive and bounded; no replacement of main technical curriculum or FacilityFlow changes solely to practice a puzzle. Use independent small Java exercises with tests.

| Strand | Unlock | Scope and progression |
|---|---|---|
| A Foundations | 1.1–1.2 | Clarification, constraints, asymptotic/time/space/amortized cost, arrays, strings, hashing, two pointers, sliding windows, prefix sums; edge cases |
| B Linear/recursion | 1.3–2.1 | Stacks, queues/deques, linked lists, recursion/base case, sorting (insertion/merge/quick concepts), binary search invariant and boundary variants |
| C Hierarchical | 2–4, after recursion | Trees/BST, traversals, heaps/priority queues, interval problems and complexity; implement representative structures |
| D Graphs | After C, Phases 4–6 | Graph representations, BFS/DFS, visited state, cycles, topological ordering, shortest-path basics with appropriate weights, connectivity |
| E Advanced patterns | After D, Phases 6–8 | Backtracking, greedy correctness, dynamic programming (state, transition, base, dependency order, memoization/tabulation), selected union-find/trie if justified |
| F Unfamiliar transfer | Phases 7–9 | Mixed timed tasks, explain code, validate assumptions, test edge cases, review complexity, retest variations |

Each exercise: clarify → naive approach → complexity → justified alternative → implement → test normal/boundary/adversarial → defend → revisit. Begin untimed; 20–30 minute drills after fundamentals; selected 45–60 minute mocks later. Start with 1–2 substantial problems/week; reduce optional volume when technical load is high. Include unfamiliar variation and spaced retest rather than memorized templates. No invented universal hiring format.

LLD strand: early object contract reasoning in 1.1–1.3; responsibility and pattern choice in 4.1/4.2; full timed clarification→class/API/sequence→invariants→implementation slice→tests→change request→trade-off defense in 4.3; unfamiliar refactoring in 4.4; module design in 4.5; add concurrency, Spring, persistence/security constraints only once studied; operational trade-offs in 8–9. Example prompts: scheduler, resource allocator, document workflow, recurring booking, bounded rate limiter after concurrency. No extra cumulative project. Score requirements, responsibilities, state/behavior, correctness, extensibility, testability and alternatives, not number of patterns.

## 10. Workload and retention

Technical hours remain dominant. Recommended split of a Course 1 study allocation: roughly 85% technical study/project/experiments/verification, 7% coding strand, 5% technical explanation/interview, 3% spaced assessment; adjust after actual weeks. For 10 hours/week this is about 8.5 technical, 0.7 coding, 0.5 explanation/interview, 0.3 review; longer coding/LLD mocks replace that week's optional practice rather than cutting technical work. If coding skill needs extra time, extend calendar duration. With 85% technical allocation, estimated total hours are roughly 1489–2200 before Phase 0 or optional enrichment. These are planning estimates, not deadlines. Do not assume full-time allocation to Course 1 because parallel courses exist.

Required: per relevant part 3–5 minute explanation, 2–3 deep interview probes, project/evidence or justified no-change; cluster-level unfamiliar reasoning, project walkthrough and separate feedback; periodic coding practice and milestone mocks; spaced retrieval after 2–3 days, 1 week, 1 month, adapt to errors. Optional: extra mocks, polishing, publication, decorative simulations. Reuse the same technical evidence. Preserve time for implementation and failure analysis. No general English/podcast tasks here.

## 11. Mastery and portfolio evidence

Separate T technical (mechanism, correctness, implementation, tests, failure, alternatives, transfer); P project (verified source, build/test/evidence, design rationale, handoff); I interview (clarification, unfamiliar reasoning, code/design/debugging, complexity/tests and timing where appropriate); C communication (accuracy, structure, clarity, audience, follow-ups, spoken comprehensibility). Suggested rubric per criterion: 0 unassessed/insufficient evidence, 1 emerging, 2 correct with prompting, 3 independent, 4 transferable under unfamiliar constraints. Record criterion-level results and next exercise; no composite score to hide correctness defects behind fluency. Mandatory correctness/evidence gates cannot be offset by communication. Technical mastery and project readiness are distinct. Human mastery requires learner attempt, not generated lesson or green CI. Critical required test failures or blocked verification remain explicit; do not label implementation complete if acceptance unmet.

At selected milestones, classify artifacts as private learning evidence, potential public portfolio, technical writing candidate, LinkedIn candidate (multiple labels possible). Record source type, exact SHA, implemented/verified/measured claims, environment, raw evidence, limitations, redaction and review status. Course 4 owns publication and personal branding. Never publish raw private logs or present lab numbers as production performance. Technical candidates include object/collection experiments, JVM profiles, concurrent invariant tests, LLD diagrams/ADRs, Spring proxy traces, network/TLS/pool labs, DB transaction proof, threat/test case studies, benchmark/incident reports and modernization review.

## 12. Revision log and coverage audit

| V4 location | V5 location | Classification and dependency impact |
|---|---|---|
| 1.1–1.4 | 1.1–1.4 | Preserved/expanded; precise Java semantics, networking and resource ownership |
| — | 1.5 | Added reproducible build/test feedback; bootstrap in 1.1 |
| 2.1–2.3 | 2.1–2.3 | Preserved/expanded bytecode, classloading, JIT, GC, JFR and benchmark methodology |
| — | 2.4 | Added native/process resource diagnostics |
| 3.1–3.4 | 3.1–3.4 | Preserved/expanded JMM, pools, async, virtual threads and NIO |
| 4.1–4.4 | 4.1–4.4 | Preserved/expanded all LLD patterns, refactoring and interview defense |
| — | 4.5 | Added explicit modular-monolith design and enforceable boundaries |
| 5.1–5.4 | 5.1–5.4 | Preserved/expanded container/proxy/Boot/extension internals |
| 6.1 | 6.1 | Preserved/expanded server and MVC execution |
| 6.2 | 6.2, 6.6 | Expanded HTTP/TLS/pooling; full reactive execution relocated to 6.6; intro WebClient remains 6.2 |
| 6.3–6.5 | 6.3–6.5 | Preserved/expanded JDBC, Spring Data/JPA, DB concurrency and invariant |
| — | 6.6 | Added dedicated reactive cluster by relocating and expanding V4 6.2 reactive content |
| — | 6.7 | Added query/schema/migration engineering |
| 7.1–7.3 | 7.1–7.3 | Preserved/expanded auth, isolation and testing |
| — | 7.4 | Added application threat/hardening/dependency risk |
| 8.1–8.3 | 8.1–8.3 | Preserved/expanded profiling, incidents and observability |
| — | 8.4 | Added quantitative overload/capacity and regression |
| 9.1–9.3 | 9.1–9.3 | Preserved/expanded build, lifecycle, modernization and capstone |
| V4 communication/interviews | Sections 8–11 + all clusters | Preserved/expanded; bounded companion strand, independent assessment |
| V4 FacilityFlow | Sections 3–4, 6–7 | Preserved; repository-first, verified checkpoint and no forced changes |
| Course 2/3/4 boundaries | Section 2 | Cross-referenced; no duplicated distributed architecture/platform/general career curriculum |

All original 33 cluster IDs retained; 7 additional clusters (1.5, 2.4, 4.5, 6.6, 6.7, 7.4, 8.4). No original phase renumbered. One explicit split/relocation (reactive depth from 6.2 to 6.6). Scope audit against V3/V4:
| Original domain / networking requirement | V5 coverage |
|---|---|
| Language, types, generics, collections, functional, contracts, exceptions, time | 1.1–1.3 |
| Java I/O, DNS/hosts/ports, TCP, sockets, framing, half-close, exceptions | 1.4 |
| JVM bytecode/loading, reflection, heap/GC/JIT and diagnostics | 2.1–2.4 |
| JMM, locks, synchronization, platform threads, executors, futures, virtual threads | 3.1–3.3 |
| NIO buffers/channels/selectors, async I/O, event loops, backpressure | 3.4, 6.6 |
| LLD, all V2/V3 patterns, design collaboration and refactoring | 4.1–4.5 |
| IoC, DI, lifecycle, proxies, AOP, Boot and extension mechanisms | 5.1–5.4 |
| HTTP/1.1 reuse, HTTP/2 multiplexing, streaming, MVC connector/servlet execution | 6.1–6.2 |
| JDK HttpClient, RestClient, WebClient, legacy client, pool/timeout/cancel/TLS | 6.2, 6.6, 9.2 |
| Reactive Streams, WebFlux, Reactor Netty, comparative workloads | 6.6, 8.1 |
| JDBC/Hikari, Spring Data/JPA/Hibernate, transactions and DB concurrency | 6.3–6.5, 6.7 |
| Security, tenant isolation, unit/integration/concurrency/property/mutation and network fault tests | 7.1–7.4, early tests throughout |
| Network-related performance, serialization, buffers, queue/pool contention, tail latency | 2.2, 6.1–6.7, 8.1–8.4 |
| Connection refused/timeout/reset/broken pipe/DNS/TLS, leaks, blocked workers/event loops | 1.4, 6.2, 6.6, 7.3, 8.2–8.3 |
| Maven, config, startup, active connections, graceful shutdown, modernization | 1.5, 5.3, 9.1–9.3 |
| Technical English, interviews, coding algorithms, LLD, project walkthroughs, portfolio | Sections 8–11 and cluster specifications |

This is a scope/traceability audit, not validation of future lesson completeness. Actual blueprint coverage, implementation, tests, runtime evidence, assessment and version compatibility remain to be verified. No external API/framework release number selected beyond target JDK; use official JLS/JVMS, JDK API/JEPs, Spring reference/source, PostgreSQL docs and Reactive Streams specification at execution; pin version and distinguish specification from implementation. No claim of current production readiness.

## 13. Approval and next-stage boundary

Current task: roadmap only. No React or Java initialization, separate contract files, cluster blueprint, application feature, actual experiment or course progress has been created by this document. After learner approves V5, establish the dual-repository execution contract, detailed project evolution map and governance/Phase 0 foundation in separately scoped execution. Only then derive a complete Cluster 1.1 blueprint from the approved roadmap; execute parts cumulatively with verified source. Preserve depth, independence, evidence and repository authority. Never use this planned roadmap as evidence that a lesson or application already exists.
