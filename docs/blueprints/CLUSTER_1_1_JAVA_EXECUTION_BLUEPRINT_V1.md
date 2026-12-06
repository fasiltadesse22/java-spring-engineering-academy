# Cluster 1.1 — Java Program Execution, Object Semantics and Correctness

**Deep-Learning Blueprint V1.0 · Academy curriculum specification**

**Roadmap authority:** [Master Roadmap V5.0](../roadmap/MASTER_ROADMAP_V5.md), Phase 1 / Cluster 1.1, immutable academy baseline 4888333b1956c63be89461b6ab3d5b4fad54d9d7; roadmap blob 3bef0a1b5a202ff689d77da913e86e28efa90ee0.  
**Engineering repository:** [FacilityFlow](https://github.com/fasiltadesse22/facilityflow-platform). At blueprint preflight GitHub reports the repository empty; no source, baseline commit, Maven build or tests exist.  
**Status:** proposed curriculum, 6 chapters and 20 planned parts; zero lessons implemented or assessed by this blueprint. Not a claim of executed experiments or human mastery.  
**Methodology:** read-only comparison with [DevOps Cluster 1.1 blueprint](https://github.com/fasiltadesse22/devops-platform-engineering-academy/blob/main/docs/blueprints/CLUSTER_1_1_LINUX_EXECUTION_BLUEPRINT_V1.md) (blob b40f29a4684bb8020f39e841d3fd7cb00c79fa49), [Distributed Systems execution contract](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/docs/contracts/DUAL_REPOSITORY_EXECUTION_CONTRACT_V1.md) (blob 2896db71913e66f711a6b38958bd32475eeaa98c), and [DevOps recovery entry](https://github.com/fasiltadesse22/devops-platform-engineering-academy/blob/main/docs/governance/CURRENT_STATE.md) (blob 101e6879b1cc4f9ad1e606ca217a06019c09f477).

## 1. Engineering problem and completion boundary

A booking system can fail before Spring ever starts: source is compiled with the wrong toolchain, reference aliases mutate supposedly valid objects, overloaded calls choose an unexpected signature, equality corrupts lookups, cleanup hides primary exceptions, local wall-clock input is ambiguous, or interval comparisons admit invalid reservations. The question is not whether the learner can recite Java syntax, but whether they can predict execution, enforce a contract, reproduce a failure, isolate evidence and defend the correction.

**Entry:** experienced programming familiarity; no assumed mastery of Java semantic distinctions. Use a diagnostic pretest (predict aliasing, overload dispatch, equality, finally and interval edges before seeing answers). Do not skip a required mechanism merely because a learner recognizes terminology.

**Exit:** independently trace compile/launch and build/test boundaries; predict value conversions, object construction and call resolution; prove value equality and defensive ownership; diagnose exception and resource lifecycle paths; model absolute and local time accurately; derive and test half-open interval semantics; explain actual FacilityFlow state and limitations in English; solve unfamiliar code/contract reasoning. No distributed/multi-instance correctness promise.

**Exclusions and dependencies:** JVM class-loader/bytecode/JIT/physical memory/GC depth belongs to Phase 2; generic erasure/collections implementation and algorithmic complexity depth to 1.2; modern functional and typed outcomes to 1.3; sockets and detailed I/O to 1.4; full Maven/testing to 1.5/7.3/9.1; JMM/concurrency to 3.1; LLD depth to Phase 4; Spring in Phase 5; real persistence and multi-instance enforcement in 6.5. Introduce only necessary minimal bridges. Do not teach Spring annotations, database, HTTP, infrastructure or distributed architecture here.

## 2. Dependency-driven chapter and part design

The six numbered roadmap scope anchors are preserved as coverage IDs, **not** assumed to be the final lesson IDs. The blueprint assigns sequential part IDs 1.1.1–1.1.20; e.g. roadmap scope 1.1.2 is expanded across parts 1.1.4–1.1.7. A future request for Part 1.1.2 refers to this blueprint's part, not the roadmap anchor. Keep UI labels and evidence records distinct.

| Chapter | Focus | Derived parts | Roadmap scope anchor | Learning outcome |
|---|---|---|---|---|
| C01 | From source code to a reproducible Java program | 1.1.1–1.1.3 | 1.1.1 | Explain compilation, launch, namespace and build boundaries and establish a minimal verified Java project. |
| C02 | Values, numeric behavior, references and aliasing | 1.1.4–1.1.7 | 1.1.2 | Predict expression and assignment outcomes from Java semantics, including error-prone numeric and reference operations. |
| C03 | Object construction, initialization, access and dispatch | 1.1.8–1.1.11 | 1.1.3 | Explain valid state creation, object collaboration and compile-time vs runtime method selection. |
| C04 | Identity, equality and immutable domain values | 1.1.12–1.1.14 | 1.1.4 | Build valid value objects and stable equality/hash behavior while preserving ownership boundaries. |
| C05 | Exceptions, failure propagation and resource ownership | 1.1.15–1.1.17 | 1.1.5 | Reason about failure control flow and guarantee resource cleanup without suppressing diagnostic evidence. |
| C06 | Time, interval semantics and integrated reservation correctness | 1.1.18–1.1.20 | 1.1.6 | Create a deterministic, testable booking domain contract and preserve its invariants without pretending distributed correctness. |

### Prerequisite graph

```text
C01 source/build/test feedback
  → C02 primitive/conversion → precision → boxing/null → reference/alias
  → C03 initialization → access/inheritance → overload → override/lifetime
C02 alias + C03 construction/dispatch
  → C04 equality → defensive ownership → record/value review
C03 construction + C04 valid state
  → C05 propagation → finally → AutoCloseable
C02 numeric + C04 immutable values + C05 failure contracts
  → C06 absolute/local time → interval algebra → integrated reservation contract
C01–C06 → unfamiliar transfer + verified baseline → Cluster 1.2
```

Cross-edges: 1.1.4→1.1.6 (conversion before boxing); 1.1.7→1.1.13 (alias graph before copy); 1.1.9→1.1.10→1.1.11 (access/candidates before dispatch); 1.1.12→1.1.14 (equality before records); 1.1.15→1.1.17 (primary cause before suppression); 1.1.18→1.1.19→1.1.20 (time before interval before workflow). Build/test tools and failure evidence recur throughout. Current planned sequential dependencies are listed in each part; meaningful concept prerequisites, not calendar-only ordering.

### Causal, failure and evolution graphs

```text
source + toolchain → compile → class artifacts → launch → observable execution
expression + declared type → conversion → value/ref → assignment/argument copy
construction → valid state → accessible API → selected signature → actual target
identity/alias → equality + ownership → invariant preservation or corruption
operation/acquisition → normal/abrupt completion → cleanup → primary/suppressed evidence
local time + zone policy → Instant endpoints → valid interval → overlap predicate
resource identity + active interval policy → single-threaded reservation decision
```

Failure graph: wrong toolchain/classpath → compiler/launcher boundary; implicit conversion → overflow/unboxing; alias/partial construction → invalid state; compile-time overload vs runtime override → unexpected target; equality/ownership violation → wrong lookup; body/cleanup fault → masked exception/leak; local time ambiguity or endpoint error → wrong conflict; check-then-act without concurrency boundary → race risk (conceptual only here). Each failure must be isolated from adjacent layers by a discriminating test. Evolution graph: empty → minimal plain Java build → stable tests → value semantics → validated resource ID/descriptor → immutable value contracts → explicit failure/resource ownership → deterministic time/interval → minimal reservation contract. No forced core changes during pure language labs.

## 3. Execution and evidence contract for this blueprint

Before Part 1.1.1, establish the separate dual-repository execution contract, project evolution map and continuity/governance records; the standalone contract path was not present at blueprint preflight. Do not assume they are already implemented. The roadmap remains governing authority until those records exist. Every part must begin by resolving live main SHAs (or explicit empty repository state), reading the roadmap, blueprint, current state/ledger, predecessor checkpoint and affected source/tests. Use stable, exact links. If a later baseline is missing, stop rather than reconstruct imagined files; reconcile before code. No phase-wide implementation in one part. Project source inspection and experiments precede project-grounded lesson authoring.

Classifications: **A** justified permanent FacilityFlow evolution, **B** bounded experiment/failure fixture, **C** conceptual analysis with no forced core code, **D** authored academy lesson/visuals. Classification in each part is planned and may be narrowed based on actual source with rationale; D does not claim a lesson exists. All proposed file names/types below are conceptual, not observed. Isolated labs can use test classes or dedicated lab directories under the real project as appropriate; preserve default build safety. Use clean source controls and redacted evidence; do not intentionally break main.

**Mandatory learning depth for each part:** concrete problem and mental model → exact language/library contracts (JLS/JVMS/JDK docs version-pinned at execution) → causal execution and code reasoning → guarantees/non-guarantees → boundary/negative cases → resource/correctness implications → actual project delta or justified no-change → reproducible experiment/diagnosis → alternatives/trade-offs → technical explanation and interview → mastery and handoff. Do not turn the blueprint into a short tutorial. Do not claim a diagram is runtime evidence. Explain mechanisms with textual depth even where visual model exists.

**Lab contract:** prediction before observation; record hypothesis, setup, variables, command, tool versions, actual exit status and raw output, test selection/count, negative control, correction, repeated result, limitations and SHA. Expected outcomes below are predictions, not results. Compare fixed/fragile variants under same conditions; use bounded tests, temporary files and deterministic inputs; no unsafe host operations. Classify each claim PLANNED/EXPECTED, SOURCE-INSPECTED, BUILD-VERIFIED, RUNTIME-VERIFIED, FAILED, NOT RUN/BLOCKED or UNRESOLVED. Test results prove observed conditions, not universal proof. Compiler errors should be reproduced via isolated fixtures or harness, never leave project uncompilable.

**Interactive contract:** for each proposed visual, define objective, model assumptions, state/controls, observable transition/result, prediction/reveal, reset, edge case, explanation, limitation, keyboard/text equivalent and unit/browser tests as applicable. Choose static diagrams when interactivity does not clarify. No fake JVM or Spring runtime claims. All planned interactions below are future lesson requirements, not implemented widgets.

**Assessment contract:** three-to-five-minute spoken English explanation after study; 2–3 high-value questions (including unfamiliar variation/follow-up), no model answer before attempt. Assess technical accuracy separately from language comprehensibility; accent is not penalized. PR/design/failure communication when natural; use actual artifacts. Independent project, technical, interview and communication gates; no learner mastery merely from authored lessons or green CI.

## Chapter C01 — From source code to a reproducible Java program

**Outcome:** Explain compilation, launch, namespace and build boundaries and establish a minimal verified Java project.

**Roadmap coverage:** scope anchor 1.1.1. Every part below must be taught at textbook depth, not reduced to this specification.

### Part 1.1.1 — Source, compilation, launch and the first FacilityFlow checkpoint

**Classification:** A+B+D. **Technical effort:** 2.5–3.5 hours. **Prerequisites:** Entry: programming familiarity; no existing project..

**Engineering question:** What actually happens between writing a Java class and executing its main method?

**Complete mechanism scope:** Source files and declarations; tokens/types at compile time; javac versus java versus JVM; source → class file → class discovery → execution; compile-time vs runtime errors and exit codes; conventional static main(String[]) and JDK-version-specific alternatives (verify before teaching); entry arguments, stdout/stderr; JDK vs runtime; class-file version; compile/run from clean directory; minimal Maven/JUnit bootstrap, dependency and compiler release compatibility, no Spring.

**Planned FacilityFlow evolution and exclusions:** Create first real baseline only at lesson execution: minimal Maven root, wrapper if compatible, conventional src/main/java and src/test/java, a FacilityFlow entry point and one meaningful smoke test. Record proposed package name after inspection; no booking rules yet. Prefer conventional entry point to minimize version dependency.

**Experiment and evidence specification:** E01: predict outputs and stages, compile tiny source via javac into isolated directory, inspect class file presence, run via java -cp, invoke valid main, change a source without recompiling, introduce syntax/type error then bad entry point; run ./mvnw -B -ntp test or verified Maven equivalent. Collect tool versions, exact commands, exit status, stdout/stderr, generated files and actual test result. Expected: compile failure differs from launch failure; stale class executes old behavior. Do not call class-file inspection full JVM internals. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Differentiate wrong source level, missing class, malformed entry, stale output and actual thrown application exception. Compare manual compilation to Maven automation; explain why running a successful command is not proof of business correctness. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Stepped source→compiler→class→launcher→JVM diagram with artifacts and fail-stage toggle. Predict whether compile or launch fails before reveal; show classpath and exit-code text; simulation not actual JVM.

**Technical English, interview and engineering communication:** Explain in 3–5 minutes why javac and java are distinct and how Maven relates. Interview: source edited but output unchanged—what evidence? Follow-up: test compiles while application launch fails; what boundaries differ? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** A clean checkout builds/tests with pinned toolchain; independently trace artifacts and failure stages; freeze first real source SHA and evidence. PR explanation: why minimal baseline before Spring. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.2 — Packages, imports, classpath and module boundaries

**Classification:** A+B+D. **Technical effort:** 2–3 hours. **Prerequisites:** 1.1.1.

**Engineering question:** How does Java find a type at compile time and runtime, and how is a package different from a module?

**Complete mechanism scope:** Package declaration vs directory convention, binary names, imports and name resolution, public visibility preview, same simple names, fully qualified names, compilation units and classpath entries; dependency/classpath vs module path; JPMS module declaration, requires/exports concepts only, unnamed module; compile-time resolution vs runtime linkage overview; class-loader internals deferred to 2.1.

**Planned FacilityFlow evolution and exclusions:** Organize minimal FacilityFlow packages coherently; add a small resource-facing type stub only if it clarifies dependency direction; avoid multi-module Maven/JPMS architecture. Keep wrong-classpath fixtures in lab directories.

**Experiment and evidence specification:** E02: compile two packages and import/use fully qualified names, change classpath root and reproduce compiler/runtime lookup failure, test same simple name conflict, compare classpath and minimal module example with actual JDK commands. Record tree, classpath, diagnostic/exit, successful correction. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Wrong package path vs wrong classpath vs missing dependency vs inaccessible declaration; compare explicit import vs fully qualified name; avoid claiming package privacy as security isolation. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Namespace/classpath resolver diagram with editable root and package; show type name → candidate path and stage; include conflicting names and missing entry with textual equivalent.

**Technical English, interview and engineering communication:** Explain classpath root using a concrete command. Interview: class exists under output folder but ClassNotFound error—why? Follow-up: import works but runtime class missing. Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Independently predict compile/run lookup and articulate module boundary without teaching class-loading implementation prematurely; hand off package layout and evidence. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.3 — Build feedback, first executable tests and debugging boundaries

**Classification:** A+B+D. **Technical effort:** 2–3 hours. **Prerequisites:** 1.1.1–1.1.2.

**Engineering question:** How do we make a small source change reproducibly verifiable?

**Complete mechanism scope:** Minimal Maven model: pom, source/test convention, compiler release, dependency test scope, lifecycle compile/test/package preview; Maven wrapper vs installed Maven; JUnit assertion/arrange-act-assert, test discovery, expected vs actual, test failure vs compilation failure, stack trace and debugger basics; clean build vs stale artifacts, reproducible environment metadata. Full Maven/testing engineering in 1.5/9.1/7.3.

**Planned FacilityFlow evolution and exclusions:** Harden initial build, add deterministic behavior test with explicit assertion (not just context existence), README run/test commands, ignore generated output. Preserve previously frozen behavior. No CI claim until actual run.

**Experiment and evidence specification:** E03: deliberate failing assertion and compile failure in isolated fixture/temporary change, run test and clean test, inspect surefire reports and exit codes, fix and re-run; compare test selection vs full regression. Collect test counts and exact JDK/Maven versions. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Skipped or undiscovered tests, stale target, mismatched Java release, accidentally passing assertion; compare test vs main smoke, trace stack frames without conflating stack trace with JVM frame layout. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Build pipeline timeline with compile/test/discovery/report stages; learner predicts where failure appears and reads sample report; distinguish proposed sample from actual evidence.

**Technical English, interview and engineering communication:** Explain a green test's scope and a failed build. Interview: Maven reports success but tests were not run—how verify? Follow-up: what evidence distinguishes compilation vs assertion failure? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Clean root build and meaningful passing/failing controls; no skipped required tests. Freeze baseline; hand off reproducible test harness. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

## Chapter C02 — Values, numeric behavior, references and aliasing

**Outcome:** Predict expression and assignment outcomes from Java semantics, including error-prone numeric and reference operations.

**Roadmap coverage:** scope anchor 1.1.2. Every part below must be taught at textbook depth, not reduced to this specification.

### Part 1.1.4 — Primitive values, conversions, overflow and expression evaluation

**Classification:** B+C+D. **Technical effort:** 2.5–3.5 hours. **Prerequisites:** 1.1.3.

**Engineering question:** When do correct-looking arithmetic expressions produce incorrect domain values?

**Complete mechanism scope:** Primitive kinds and ranges, literal typing, assignment conversion, numeric promotion, widening/narrowing, casts, truncation, integral overflow wrap, checked arithmetic Math.addExact etc., division/remainder sign and divide-by-zero, precedence/evaluation order/short circuit, boolean and char distinctions, increment and compound assignment; no claims on JVM physical layout.

**Planned FacilityFlow evolution and exclusions:** Keep core unchanged; use isolated lab for booking capacity/count arithmetic. Introduce a validated quantity only if actual feature needs it, not artificial counters. Document numeric boundary policy for later code.

**Experiment and evidence specification:** E04: table-driven boundary tests MIN/MAX, add overflow, narrowing, integer division, expression order and side-effect short circuit; compare ordinary arithmetic to exact operation; collect outputs/exception types and test results. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Silent overflow, truncation, unexpected evaluation side effects, divide-by-zero; compare exact integer vs widened intermediate, state what inputs each permits. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Numeric range number line with selectable type/value/operator, overflow marker and before/after bit/decimal interpretation; separate conceptual representation from memory.

**Technical English, interview and engineering communication:** Explain overflow and promotion with a booking-count example. Interview: why assignment to long may not prevent int overflow? Follow-up: choose a safe validation contract. Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Predict unfamiliar numeric expressions and test boundary/negative cases; hand off precision decisions. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.5 — Floating-point, decimal arithmetic and precision contracts

**Classification:** B+C+D. **Technical effort:** 2–3 hours. **Prerequisites:** 1.1.4.

**Engineering question:** How do representation, rounding and comparison affect precise values?

**Complete mechanism scope:** IEEE 754 conceptual binary floating-point, representation/rounding, NaN, infinities, signed zero, comparisons and tolerance limits; BigDecimal construction from String/valueOf vs double, scale/precision, arithmetic, explicit rounding and MathContext, compareTo vs equals, nonterminating division, currency/unit context; no financial feature imposed.

**Planned FacilityFlow evolution and exclusions:** Isolated pricing/duration-like numeric lab, no actual billing module. Use decimal value only if a genuine requirement arises later; document comparison/rounding contract.

**Experiment and evidence specification:** E05: compare 0.1+0.2, NaN/signed-zero behavior, BigDecimal constructors, scale equality vs numeric comparison and nonterminating division; test explicit rounding modes and verify actual values. Capture actual test output with expected predictions. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Exact decimal expectation on binary double, scale-sensitive equals, implicit rounding and division exception; compare integer minor units/BigDecimal/double for different domains. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Number representation comparison with operation, scale/rounding controls, decimal result and equality vs numeric-order labels; no fabricated floating-point internals.

**Technical English, interview and engineering communication:** Explain why BigDecimal is not a magic precision fix. Interview: 1.0 and 1.00 in map keys—what contract matters? Follow-up: how choose rounding at boundary? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Defend numeric representation and explicit rounding/equality policy; do not promote lab into domain unnecessarily. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.6 — Boxing, unboxing, null and primitive/reference boundaries

**Classification:** B+C+D. **Technical effort:** 2–3 hours. **Prerequisites:** 1.1.4–1.1.5.

**Engineering question:** Why can a seemingly simple value comparison or arithmetic operation throw or behave differently?

**Complete mechanism scope:** Wrapper objects, boxing/unboxing contexts, null unboxing, wrapper identity vs value equality, cache guarantees vs observed implementation, conditional expression type and mixed primitive/wrapper comparison, nullable data and default values of fields vs definite assignment of local variables; use of primitive vs wrapper in APIs; generics deferred.

**Planned FacilityFlow evolution and exclusions:** Add isolated nullable count/input fixture; if actual API takes nullable input, validate at boundary; do not add redundant wrappers to core.

**Experiment and evidence specification:** E06: predict primitive/wrapper comparisons, small vs larger cached values (distinguish spec bounds from implementation), null unboxing, conditional expression and local uninitialized compile failure; capture compiler/runtime evidence and negative tests. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** NullPointerException caused by implicit conversion, reference identity used for value, default field assumptions; compare explicit null check vs primitive non-null contract. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Expression conversion trace with operand types, inserted box/unbox operation, null branch and result; prediction quiz with accessible explanation.

**Technical English, interview and engineering communication:** Explain wrapper == vs equals and null unboxing. Interview: reason about a conditional mixing int and Integer; follow-up: design API to avoid nullable count. Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Distinguish guarantees from cache observations; predict conversion failures and select an explicit nullability contract. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.7 — Reference values, aliasing, mutation and pass-by-value

**Classification:** A+B+D. **Technical effort:** 3–4 hours. **Prerequisites:** 1.1.4–1.1.6.

**Engineering question:** What is copied when a Java method receives an object reference, and why can callers still observe mutation?

**Complete mechanism scope:** Variable vs object, reference value and null, assignment copies value, Java pass-by-value including references, alias graphs, rebinding vs mutation, argument evaluation, arrays and mutable holder examples, scope/lifetime distinction, shallow copy vs shared nested object preview, reference identity vs address misconception; no concrete stack/heap placement guarantee.

**Planned FacilityFlow evolution and exclusions:** Create minimal resource identifier representation (provisional immutable simple type if needed); add lab that demonstrates a mutable input alias corrupting a draft resource descriptor, then isolate or defend against aliasing. Do not finalize equality yet; keep actual core valid.

**Experiment and evidence specification:** E07: draw before/after graphs, pass primitive/reference, reassign parameter, mutate aliased holder, return reference, array copy sharing nested mutable values; assert caller-visible outcomes. Negative fixture must fail before correction and pass after. Record diagrams linked to source/test. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Confusing reference passing with pass-by-reference, shared mutable state, null dereference, shallow copy mistaken for independent graph; compare explicit copy vs ownership transfer vs immutable value. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Interactive variable/object graph: select assignment, call, mutate, rebind; show distinct slots and objects, before/after timeline, reset and predict; no physical address claims.

**Technical English, interview and engineering communication:** Explain pass-by-value to another backend engineer with rebind/mutate examples. Interview: predict a swap method and shared nested array; follow-up: what changes if record contains mutable list? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Independently trace alias graph and mutation boundaries, justify defensive ownership; handoff to constructors and equality. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

## Chapter C03 — Object construction, initialization, access and dispatch

**Outcome:** Explain valid state creation, object collaboration and compile-time vs runtime method selection.

**Roadmap coverage:** scope anchor 1.1.3. Every part below must be taught at textbook depth, not reduced to this specification.

### Part 1.1.8 — Constructors, initialization order and partially initialized objects

**Classification:** A+B+D. **Technical effort:** 3–4.5 hours. **Prerequisites:** 1.1.7.

**Engineering question:** When does an object become valid, and which initialization operations execute first?

**Complete mechanism scope:** Default values, instance field initializers, initialization blocks, constructor delegation this/super, superclass/subclass ordering, static initialization vs instance construction, default constructor and definite assignment, constructor exceptions, final field assignment and initialization, calling overridable method from constructor and partially initialized state, this escape preview; JDK 25 constructor rules verify actual version rather than assert obsolete first-statement rule.

**Planned FacilityFlow evolution and exclusions:** Introduce resource identifier and simple resource descriptor with explicit constructor validation; keep immutable decisions provisional until C04. Use isolated superclass/subclass tracer rather than production inheritance.

**Experiment and evidence specification:** E08: trace static/instance initializers and constructors, two instantiations, delegated constructors, invalid constructor and overridden method invoked early; compare safe factory/constructor validation. Inspect output order and actual failed assertions. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Partially initialized object, invalid default value, constructor throws after side effect, misleading static initialization assumptions; compare simple constructor vs validated factory without pattern overuse. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Construction timeline with class/static/instance layers and field values; trigger first vs repeated construction and override call; prediction before reveal.

**Technical English, interview and engineering communication:** Explain initialization order with trace. Interview: what value does override see during superclass construction? Follow-up: why avoid escaping this? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Validate constructor invariants and distinguish class initialization from per-instance state; JMM safe publication deferred to 3.1. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.9 — Access control, static/instance state and inheritance contracts

**Classification:** A+B+C+D. **Technical effort:** 2.5–3.5 hours. **Prerequisites:** 1.1.8.

**Engineering question:** Who can access or change state, and when is inheritance a legitimate relationship?

**Complete mechanism scope:** private/package/protected/public access, package vs subclass rules, static member access/hiding vs instance state, final variable/reference/class/method meanings, inheritance/substitutability intuition, interface contracts, composition vs inheritance, encapsulation, access modifiers vs thread safety/security; avoid framework reflection details.

**Planned FacilityFlow evolution and exclusions:** Give resource descriptor explicit encapsulation and package boundaries, use composition for unrelated resource kinds. Avoid artificial subclass hierarchy; temporary access/inheritance examples in lab.

**Experiment and evidence specification:** E09: compile access matrix across package/subclass, static shared counter vs instance field, hidden static member, final reference mutation, invalid override of final method; run positive/negative compile cases. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Exposed mutable internals, protected access misunderstood, static state shared unexpectedly, final reference mistaken for immutable object; compare composition and inheritance under change request. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Access matrix and object/class state diagram, toggle caller location and member modifier; explain compile diagnostics and shared static state.

**Technical English, interview and engineering communication:** Explain access vs invariant ownership. Interview: can final List still change? Follow-up: when would protected access fail across packages? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Choose minimal visibility and reason about static vs instance ownership; deeper SOLID and LLD deferred to Phase 4. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.10 — Overload resolution and compile-time method selection

**Classification:** B+C+D. **Technical effort:** 2.5–3.5 hours. **Prerequisites:** 1.1.6, 1.1.9.

**Engineering question:** Why does Java select a particular overloaded method even when the runtime object is a subtype?

**Complete mechanism scope:** Method signatures vs return type, applicability phases (strict, loose, varargs), primitive widening vs boxing, reference widening, most-specific selection, null ambiguity, declared argument types, casts, varargs arrays, compile-time diagnostics and overload vs override distinction; generics/erasure depth in 1.2.

**Planned FacilityFlow evolution and exclusions:** Avoid overloaded reservation API unless there is justified contract; use bounded overload lab with resource/identifier types, not production overload proliferation.

**Experiment and evidence specification:** E10: matrix of int/long/Integer/Object/varargs and null/subtypes, predict selected signature or ambiguity, compile and run each isolated case; compare explicit cast or named methods. Record actual compiler diagnostics. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Wrong overload due to declared type or conversion, null ambiguity, overload addition changing recompiled behavior; compare overloaded API vs explicit names. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Candidate elimination tree: declared types→applicability→specificity→selected signature/ambiguity; reveal compiler evidence separately.

**Technical English, interview and engineering communication:** Explain overload selection vs runtime type. Interview: given overloaded primitive/wrapper/varargs calls, predict results; follow-up: adding overload changes source compatibility? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Predict selected signature and justify API design; hand off to runtime dispatch. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.11 — Override dispatch, polymorphism, identity and object lifetime

**Classification:** B+C+D. **Technical effort:** 2.5–3.5 hours. **Prerequisites:** 1.1.8–1.1.10.

**Engineering question:** How does the actual receiver determine runtime behavior after compile-time selection?

**Complete mechanism scope:** Override rules, covariant return and checked exception restrictions, @Override, dynamic dispatch of eligible instance methods vs static hiding/field access/private methods; interface implementation/default method conflict basics, super calls, up/downcast and instanceof, object identity/reference lifetime/reachability, scope vs collection vs explicit resource close; bytecode and JIT deferred to Phase 2.

**Planned FacilityFlow evolution and exclusions:** Use isolated interface/implementation dispatch lab; keep core simple and don't add strategy framework. Review existing resource descriptor for misleading inheritance/dispatch.

**Experiment and evidence specification:** E11: base-typed reference to subclass, overloaded vs overridden call, static/field hiding, invalid override, cast failure, explicit super; demonstrate reachable alias after variable scope ends conceptually and via returned reference, not GC timing. Capture outputs and compiler errors. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Confusing field access with virtual dispatch, unsafe cast, accidental overload instead of override, treating object lifetime as block lifetime; compare direct implementation vs interface only where variation exists. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Two-stage call diagram (declared type → selected signature → receiver → implementation); toggles static/virtual/field with explanation; object reachability graph not memory map.

**Technical English, interview and engineering communication:** Explain overload vs override with one example. Interview: predict calls using parent reference and child instance; follow-up: where does private/static dispatch differ? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Trace method selection and actual implementation independently; distinguish lifetime from resource ownership; hand off to equality contracts. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

## Chapter C04 — Identity, equality and immutable domain values

**Outcome:** Build valid value objects and stable equality/hash behavior while preserving ownership boundaries.

**Roadmap coverage:** scope anchor 1.1.4. Every part below must be taught at textbook depth, not reduced to this specification.

### Part 1.1.12 — Object identity, logical equality and hash contracts

**Classification:** A+B+D. **Technical effort:** 3–4 hours. **Prerequisites:** 1.1.7–1.1.11.

**Engineering question:** What makes two distinct objects represent the same domain value, and why must hash behavior agree?

**Complete mechanism scope:** Reference identity == vs Object.equals default, reflexivity/symmetry/transitivity/consistency/non-null, equal implies equal hash (not converse), collision intuition, equality across inheritance and records, stable fields, mutable key failure, minimal HashMap/HashSet lookup intuition only (internals in 1.2), identity hash not unique address.

**Planned FacilityFlow evolution and exclusions:** Finalize resource ID equality and hash contract using a simple immutable representation; compare class vs record before deciding. Keep hash-key corruption in lab; test actual ID contract.

**Experiment and evidence specification:** E12: table of equality pairs/triples, null, distinct equal instances, collisions, mutable key inserted then changed; check contains/get before and after; compare stable key; record observed lookup and contracts without claiming guaranteed failure for every mutated key. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Inconsistent equals/hashCode, symmetry broken by subtype, mutation of key, numeric scale mismatch; compare identity vs value depending on domain identity. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Equality relationship graph and hash-bucket conceptual model; choose equality fields/mutate key, predict retrieval, display contract violations and collision limitation.

**Technical English, interview and engineering communication:** Explain equal vs identical and hash contract. Interview: two objects equal but hash differs—what can happen? Follow-up: why collisions are valid? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Pass contract and lookup tests; independently defend resource identity semantics; hand off to immutable state. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.13 — Immutability, defensive copying and valid state ownership

**Classification:** A+B+D. **Technical effort:** 3–4.5 hours. **Prerequisites:** 1.1.7–1.1.12.

**Engineering question:** How can a value retain its invariant after construction when callers hold aliases?

**Complete mechanism scope:** Final fields vs immutability, shallow/deep immutability, transitively mutable graph, defensive copy at input/output, arrays and collections minimal copy API preview, unmodifiable view vs independent snapshot, immutable component selection, validation before publication, copy cost and ownership alternatives; JMM final-field visibility deferred.

**Planned FacilityFlow evolution and exclusions:** Harden resource descriptor/identifier; add a justified immutable value with mutable-input test fixture if domain requires metadata; avoid pointless copying immutable components. Design interval representation shape but defer time arithmetic until C06.

**Experiment and evidence specification:** E13: mutate input array/list after construction and attempt mutation of getter; compare unmodifiable view vs defensive copy, nested mutable element case; assert original object state remains valid. Record failing naive fixture and correction. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Final field with mutable reference, copy only one level, unmodifiable view backed by mutable source, validation bypass; compare immutable elements, copy, and explicit ownership. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Alias/copy graph with shallow/deep/view/snapshot controls, mutate original and output, show invariant before/after; textual state table and limitation.

**Technical English, interview and engineering communication:** Explain why final is not deep immutability. Interview: immutable class returns array—what breaks? Follow-up: how avoid excessive copies safely? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Demonstrate valid state cannot be externally mutated through supported API; defend ownership/copy costs. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.14 — Records, value-object design and equality review

**Classification:** A+B+C+D. **Technical effort:** 2.5–3.5 hours. **Prerequisites:** 1.1.12–1.1.13.

**Engineering question:** When is a record an appropriate representation and when is a conventional class better?

**Complete mechanism scope:** Record components, canonical/compact constructors, generated accessors/equals/hashCode/toString, explicit validation/normalization, restrictions and nominal semantics, shallow nature of record immutability, mutable components/arrays and equality traps, sensitive toString, class vs record vs primitive/string identifier, value vs entity identity distinction; advanced pattern matching deferred 1.3.

**Planned FacilityFlow evolution and exclusions:** Finalize minimal ResourceId/value types and constructor tests; record ADR if material design choice; ensure no public API leaks mutable input. No persistence annotations or framework.

**Experiment and evidence specification:** E14: compare record and class equality, compact constructor validation, array/list component mutation and generated equality behavior, normalization consistency; test chosen ID and negative inputs. Collect actual source/outputs/tests. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Record assumed deeply immutable, generated equality unsuitable for array/value semantics, sensitive output and invalid normalization; compare record/class under changed requirement. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Side-by-side class/record contract matrix, component graph and generated behavior trace; prediction questions, not decorative code screenshots.

**Technical English, interview and engineering communication:** Defend ResourceId representation in PR review. Interview: record with List or byte[]—what guarantees? Follow-up: would an entity use same equality? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Explain generated vs chosen behavior, pass ID validation/equality tests and review invariant; hand off explicit error contracts. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

## Chapter C05 — Exceptions, failure propagation and resource ownership

**Outcome:** Reason about failure control flow and guarantee resource cleanup without suppressing diagnostic evidence.

**Roadmap coverage:** scope anchor 1.1.5. Every part below must be taught at textbook depth, not reduced to this specification.

### Part 1.1.15 — Exception categories, propagation and diagnostic cause chains

**Classification:** A+B+D. **Technical effort:** 2.5–3.5 hours. **Prerequisites:** 1.1.8, 1.1.14.

**Engineering question:** What should callers observe when a Java operation cannot meet its contract?

**Complete mechanism scope:** Throwable/Error/Exception hierarchy, checked vs unchecked compile-time handling, throw vs throws, catch matching and ordering, propagation and stack trace, cause chain, exception translation preserving cause/context, invalid arguments vs expected business rejection vs infrastructure failure, do not catch Throwable indiscriminately; no production error mapping yet.

**Planned FacilityFlow evolution and exclusions:** Define minimal domain validation exception policy (standard IllegalArgumentException or justified domain type); preserve explicit causes in lab boundary translation; no generic exception hierarchy or HTTP status.

**Experiment and evidence specification:** E15: compile checked exception omission, throw through nested calls, catch matching, wrap preserving cause, compare swallowed/rewrapped error; assert type/cause/message where contract appropriate. Capture stack trace and compile diagnostics. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Lost root cause, broad catch hides failure, checked vs unchecked conflated with severity, wrong classification; compare exception vs explicit outcome with full typed outcome deferred to 1.3. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Call-stack propagation timeline with catch choices and cause chain; show actual exception identity vs displayed stack trace; learner predicts handler.

**Technical English, interview and engineering communication:** Explain checked/unchecked without equating checked with recoverable. Interview: when wrap and preserve cause? Follow-up: distinguish invalid input from normal booking conflict. Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Predict propagation and retain diagnostic evidence; hand off finally/cleanup. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.16 — Try, catch, finally and abrupt completion

**Classification:** B+C+D. **Technical effort:** 2–3 hours. **Prerequisites:** 1.1.15.

**Engineering question:** Which result or exception survives when cleanup itself changes control flow?

**Complete mechanism scope:** Normal vs abrupt completion, catch/finally ordering, return evaluation before finally, finally return/throw masking previous result or exception, nested try/finally, loop control interactions, exceptions in handlers, limits of finally (process termination/fatal conditions), cleanup vs recovery; suppressed exceptions introduced next.

**Planned FacilityFlow evolution and exclusions:** Isolated failure-flow lab only; audit core code for broad catch/finally masking; no need for artificial resource in production.

**Experiment and evidence specification:** E16: matrix normal return/throw, finally completes/throws/returns, catch throws, nested finally; record observed output/result and missing original cause; compare explicit preservation and try-with-resources next. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Finally masks primary failure or return, cleanup assumed unconditional in all process failures, exception swallowed; compare manual finally and automatic resource closure. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Control-flow timeline with selectable primary and cleanup outcomes, identify surviving result and lost diagnostic; explain no actual process termination in default demo.

**Technical English, interview and engineering communication:** Explain why return in finally is dangerous. Interview: predict nested try/finally output; follow-up: what if cleanup fails during original exception? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Trace normal/abrupt paths; identify masking without memorizing output; hand off AutoCloseable. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.17 — AutoCloseable, try-with-resources and deterministic cleanup

**Classification:** B+A+D. **Technical effort:** 3–4 hours. **Prerequisites:** 1.1.15–1.1.16.

**Engineering question:** Who owns a resource and how can Java close it while retaining the primary failure?

**Complete mechanism scope:** AutoCloseable vs Closeable, try-with-resources translation concept, initialization order and reverse close order, failure during acquisition, body exception vs close exception, suppressed exceptions and getSuppressed vs getCause, idempotency not guaranteed for arbitrary AutoCloseable, ownership transfer and borrowed vs owned resource, explicit close vs reachability/GC, safe exception handling and bounded files; sockets deeper in 1.4.

**Planned FacilityFlow evolution and exclusions:** Introduce isolated AutoCloseable tracker and temporary-file lab; if actual core opens resources, correct lifecycle; otherwise no persistent business change. Add evidence for deterministic cleanup.

**Experiment and evidence specification:** E17: two tracked resources with configurable acquire/body/close failures; log acquisition and reverse closure; assert primary/suppressed exceptions including partial acquisition, normal closure and close-only failure; use temporary file with cleanup. Capture logs, tests and actual close counts. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Leaked resources, partial initialization leak, close masking body failure, double-close assumption, closing borrowed resource; compare manual try/finally with TWR and explicit ownership contract. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Resource lifecycle timeline with per-resource acquire/body/close failure toggles, reverse order and primary/suppressed tree; test transition model and accessible output.

**Technical English, interview and engineering communication:** Explain primary vs suppressed exception using a real trace. Interview: second acquisition fails—what closes? Follow-up: who closes injected resource? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Prove deterministic owned resource closure and failure evidence; distinguish GC from release; hand off time and interval contracts. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

## Chapter C06 — Time, interval semantics and integrated reservation correctness

**Outcome:** Create a deterministic, testable booking domain contract and preserve its invariants without pretending distributed correctness.

**Roadmap coverage:** scope anchor 1.1.6. Every part below must be taught at textbook depth, not reduced to this specification.

### Part 1.1.18 — java.time, instants, local time, zones, durations and deterministic clocks

**Classification:** A+B+D. **Technical effort:** 3–4.5 hours. **Prerequisites:** 1.1.4, 1.1.13–1.1.17.

**Engineering question:** What exactly does a reservation timestamp represent, and how can it be tested without depending on wall-clock time?

**Complete mechanism scope:** Instant timeline, LocalDate/LocalTime/LocalDateTime vs ZonedDateTime/OffsetDateTime, ZoneId vs ZoneOffset, DST gap/overlap and explicit resolution/rejection, Duration vs Period, chronology/precision and serialization boundary preview, Clock.systemUTC/fixed/offset, now vs supplied instant, wall clock vs elapsed monotonic measurement concept; verify zone rules on actual JDK/tzdb, no invented DST outputs.

**Planned FacilityFlow evolution and exclusions:** Introduce explicit time policy for FacilityFlow: domain interval endpoints as Instant, user-facing zone conversion at boundary when needed; inject Clock where current-time rule exists, avoid unnecessary clock for pure interval comparisons. Document ambiguous local input policy before implementation.

**Experiment and evidence specification:** E18: fixed clock test, compare same instant in zones, DST gap/overlap with actual zone rules (e.g. America/New_York dates chosen after checking tzdb), duration across transition vs calendar period, equal instants with different offsets; capture zone ID, JDK/tzdb where available, actual outputs. No sleeps. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Ambiguous/nonexistent local time silently shifted, default zone dependency, nondeterministic now, duration confused with calendar day; compare explicit offset vs rejecting ambiguous input, store instant + zone when business requires. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Timeline vs local wall-clock diagram with selectable zone and gap/overlap cases, offset choices and UTC mapping; use actual verified fixtures for displayed examples; fixed clock control.

**Technical English, interview and engineering communication:** Explain Instant vs LocalDateTime and DST risk. Interview: booking 01:30 on fall-back day—what inputs are necessary? Follow-up: why fixed Clock? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Test deterministic current-time rules and distinguish local time from absolute interval; hand off immutable interval. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.19 — Half-open intervals, boundary algebra and immutable reservation values

**Classification:** A+B+D. **Technical effort:** 3–4.5 hours. **Prerequisites:** 1.1.12–1.1.14, 1.1.18.

**Engineering question:** How can we represent reservations so boundary cases are mathematically correct and impossible states are rejected?

**Complete mechanism scope:** Half-open [start,end), start strictly before end, null rejection, overlap iff a.start < b.end && b.start < a.end, derivation via disjoint cases, symmetry, adjacency, equality, containment, disjoint, zero/negative length rejection, time precision and conversion boundaries, immutable endpoints and value equality, pure function vs stateful operation; no inclusive endpoint assumption.

**Planned FacilityFlow evolution and exclusions:** Implement immutable ReservationInterval or justified equivalent, validated Instant endpoints, pure overlaps method, meaningful duration if required; integrate ResourceId and minimal Reservation contract. No database/concurrent guard here.

**Experiment and evidence specification:** E19: exhaustive boundary table (before, after, touches both directions, partial overlaps, contained, identical, invalid null/equal/reversed); symmetric property tests with deterministic generated inputs or parameterized cases; compare wrong <= predicate and demonstrate adjacency regression. Record test results and actual source. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Off-by-one adjacency, wrong conjunction/disjunction, time conversion ambiguity, invalid intervals and mutable bounds; compare closed vs half-open contracts; don't claim interval predicate alone prevents concurrent overlapping bookings. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Interactive interval number line with movable start/end, shaded intersection, exact inequality truth values, invalid-input feedback, reset and keyboard inputs; show same-resource rule separately from pure overlap.

**Technical English, interview and engineering communication:** Explain overlap formula and prove adjacent intervals do not conflict. Interview: derive from disjointness, not memorized expression; follow-up: what changes for closed interval? Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** Independently derive predicate, pass negative/boundary/symmetry tests, preserve valid interval; hand off booking contract. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

### Part 1.1.20 — Reservation contracts, invariant ownership and cluster synthesis

**Classification:** A+B+C+D. **Technical effort:** 3.5–5 hours. **Prerequisites:** 1.1.1–1.1.19.

**Engineering question:** How do language-level contracts compose into a correct minimal reservation workflow, and where does correctness stop?

**Complete mechanism scope:** Resource identity, immutable reservation interval, valid state transitions at minimum needed, active vs inactive/cancelled semantics if introduced, same-resource conflict rule vs interval-only overlap, single-threaded/in-memory reference behavior, validation vs availability vs guarantee, deterministic Clock for any now-based policy, failure contracts and explicit ownership, contract tests and baseline provenance. No data store or concurrent/multi-instance guarantee; 3.1/6.5 deepen authority.

**Planned FacilityFlow evolution and exclusions:** Implement minimal plain-Java reservation contract and single-threaded conflict check only if justified; keep simple in-memory representation or small pure policy, no prematurely introduced generic catalog/repository framework. Preserve resource identity/interval and test fixtures. If active lifecycle needs only a boolean/enum, choose minimum explicit representation. Record known limits and next cluster handoff.

**Experiment and evidence specification:** E20: table-driven scenario for same/different resource, adjacent/overlap/identical, invalid endpoints, cancelled/inactive if modeled, fixed clock rule if implemented; demonstrate naive check with wrong resource filtering; run complete clean build and earlier labs/regression; capture exact SHAs, commands, tests, observations, negative controls and limitations. Prediction, discriminating control, actual output and limitation must be recorded; execution is not part of blueprint creation.

**Failure analysis and alternatives:** Invalid construction, mutable alias, inconsistent equality, wrong resource matching, hidden time dependence, misunderstood concurrency; compare pure validation vs check-then-act single-threaded guard. Do not run multi-thread correctness claims here. Diagnose from symptom through competing hypotheses, test, cause, correction and regression, rather than simply naming an exception.

**Visual learning specification:** Integrated reservation timeline + object contract/effect graph, select resource/interval/status and predict outcome; show applicability limitations explicitly. Cluster review uses unfamiliar cases, not a new app simulation falsely called proof.

**Technical English, interview and engineering communication:** 5-minute project walkthrough: source→value contracts→construction/equality→failure/cleanup→time/invariant. Interview: predict unfamiliar dispatch/equality/interval code; design valid value object under changed input; follow-up: why two requests can still race? No model answers before attempt. Assess explanation structure, technical accuracy, example, failure/trade-off and response to unfamiliar follow-up; do not supply a memorized speech or full solution before attempt.

**Mastery and checkpoint handoff:** All cluster requirements mapped, clean baseline/tests and justified no-change parts recorded; independent unfamiliar assessment; freeze actual commit and hand off to 1.2 generics/collections. No claim of human mastery or production readiness. Update provenance with actual baseline/result SHAs or explicit no-change rationale; record private experiment evidence and any public candidate only after redaction/review.

## 4. FacilityFlow cumulative evolution and checkpoint matrix

All states are **planned**. The actual repository is empty as observed at blueprint time. Planned Java 25 LTS target; verify stable toolchain, Maven/compiler/test compatibility and exact versions before bootstrap. No Spring Boot until Phase 5. Build minimal conventional plain Java project (Maven wrapper if suitable, JUnit); choose actual package names/files after inspection. Do not add layers, frameworks or services to satisfy a lesson count.

| Part | Planned resulting engineering state | Core change or lab | Required evidence |
|---|---|---|---|
| 1.1.1 | Create first real baseline only at lesson execution: minimal Maven root, wrapper if compatible, conventional src/main/java and src/test/java, a FacilityFlow entry point and one meaningful smoke test. Record proposed package name after inspection; no booking rules yet. Prefer conventional entry point to minimize version dependency. | A+B+D | E01; actual source/test or explicit no-change, commands and outcome |
| 1.1.2 | Organize minimal FacilityFlow packages coherently; add a small resource-facing type stub only if it clarifies dependency direction; avoid multi-module Maven/JPMS architecture. Keep wrong-classpath fixtures in lab directories. | A+B+D | E02; actual source/test or explicit no-change, commands and outcome |
| 1.1.3 | Harden initial build, add deterministic behavior test with explicit assertion (not just context existence), README run/test commands, ignore generated output. Preserve previously frozen behavior. No CI claim until actual run. | A+B+D | E03; actual source/test or explicit no-change, commands and outcome |
| 1.1.4 | Keep core unchanged; use isolated lab for booking capacity/count arithmetic. Introduce a validated quantity only if actual feature needs it, not artificial counters. Document numeric boundary policy for later code. | B+C+D | E04; actual source/test or explicit no-change, commands and outcome |
| 1.1.5 | Isolated pricing/duration-like numeric lab, no actual billing module. Use decimal value only if a genuine requirement arises later; document comparison/rounding contract. | B+C+D | E05; actual source/test or explicit no-change, commands and outcome |
| 1.1.6 | Add isolated nullable count/input fixture; if actual API takes nullable input, validate at boundary; do not add redundant wrappers to core. | B+C+D | E06; actual source/test or explicit no-change, commands and outcome |
| 1.1.7 | Create minimal resource identifier representation (provisional immutable simple type if needed); add lab that demonstrates a mutable input alias corrupting a draft resource descriptor, then isolate or defend against aliasing. Do not finalize equality yet; keep actual core valid. | A+B+D | E07; actual source/test or explicit no-change, commands and outcome |
| 1.1.8 | Introduce resource identifier and simple resource descriptor with explicit constructor validation; keep immutable decisions provisional until C04. Use isolated superclass/subclass tracer rather than production inheritance. | A+B+D | E08; actual source/test or explicit no-change, commands and outcome |
| 1.1.9 | Give resource descriptor explicit encapsulation and package boundaries, use composition for unrelated resource kinds. Avoid artificial subclass hierarchy; temporary access/inheritance examples in lab. | A+B+C+D | E09; actual source/test or explicit no-change, commands and outcome |
| 1.1.10 | Avoid overloaded reservation API unless there is justified contract; use bounded overload lab with resource/identifier types, not production overload proliferation. | B+C+D | E10; actual source/test or explicit no-change, commands and outcome |
| 1.1.11 | Use isolated interface/implementation dispatch lab; keep core simple and don't add strategy framework. Review existing resource descriptor for misleading inheritance/dispatch. | B+C+D | E11; actual source/test or explicit no-change, commands and outcome |
| 1.1.12 | Finalize resource ID equality and hash contract using a simple immutable representation; compare class vs record before deciding. Keep hash-key corruption in lab; test actual ID contract. | A+B+D | E12; actual source/test or explicit no-change, commands and outcome |
| 1.1.13 | Harden resource descriptor/identifier; add a justified immutable value with mutable-input test fixture if domain requires metadata; avoid pointless copying immutable components. Design interval representation shape but defer time arithmetic until C06. | A+B+D | E13; actual source/test or explicit no-change, commands and outcome |
| 1.1.14 | Finalize minimal ResourceId/value types and constructor tests; record ADR if material design choice; ensure no public API leaks mutable input. No persistence annotations or framework. | A+B+C+D | E14; actual source/test or explicit no-change, commands and outcome |
| 1.1.15 | Define minimal domain validation exception policy (standard IllegalArgumentException or justified domain type); preserve explicit causes in lab boundary translation; no generic exception hierarchy or HTTP status. | A+B+D | E15; actual source/test or explicit no-change, commands and outcome |
| 1.1.16 | Isolated failure-flow lab only; audit core code for broad catch/finally masking; no need for artificial resource in production. | B+C+D | E16; actual source/test or explicit no-change, commands and outcome |
| 1.1.17 | Introduce isolated AutoCloseable tracker and temporary-file lab; if actual core opens resources, correct lifecycle; otherwise no persistent business change. Add evidence for deterministic cleanup. | B+A+D | E17; actual source/test or explicit no-change, commands and outcome |
| 1.1.18 | Introduce explicit time policy for FacilityFlow: domain interval endpoints as Instant, user-facing zone conversion at boundary when needed; inject Clock where current-time rule exists, avoid unnecessary clock for pure interval comparisons. Document ambiguous local input policy before implementation. | A+B+D | E18; actual source/test or explicit no-change, commands and outcome |
| 1.1.19 | Implement immutable ReservationInterval or justified equivalent, validated Instant endpoints, pure overlaps method, meaningful duration if required; integrate ResourceId and minimal Reservation contract. No database/concurrent guard here. | A+B+D | E19; actual source/test or explicit no-change, commands and outcome |
| 1.1.20 | Implement minimal plain-Java reservation contract and single-threaded conflict check only if justified; keep simple in-memory representation or small pure policy, no prematurely introduced generic catalog/repository framework. Preserve resource identity/interval and test fixtures. If active lifecycle needs only a boolean/enum, choose minimum explicit representation. Record known limits and next cluster handoff. | A+B+C+D | E20; actual source/test or explicit no-change, commands and outcome |

Preserve booking invariants: valid start/end instants, half-open intervals, same resource and active state semantics, no overlapping active reservations within the single-threaded reference behavior. This is **not** a concurrent or multi-instance enforcement guarantee. 3.1 introduces temporary single-process concurrency control and 6.5 replaces it with database-backed correctness. No premature persistence, framework, authentication, network protocol, catalog indexing or pricing subsystem. Initial milestone should be small and independently runnable.

**Freeze protocol:** first project commit has no inherited application SHA because repo empty; explicitly record initial state, resulting SHA and exact toolchain. Later parts inspect actual previous checkpoint. Changes go through scoped feature branch/PR where feasible, run relevant positive/negative tests and regression, capture evidence, merge only when requirements met, then pin verified SHA in academy lesson and provenance. Academy and project commits are independent; no circular future SHA. A conceptual part may keep same project SHA; if isolated lab code changes, pin actual lab commit and explain no core change. Store actual evidence record with roadmap version, blueprint version, part, baseline/result SHA, classification, scope, commands, environment, raw observed results, failures/limitations, ADR if material, links, next dependency; verify merge/main status separately. Do not label required blocked checks as successful.

## 5. Experiment, failure and evidence matrix

| Experiment | Discriminating mechanism | Main failure | Evidence required |
|---|---|---|---|
| E01 | Compile vs launch vs runtime | stale artifact, wrong entry point | command/output/exit, files, test result |
| E02 | package/classpath/module visibility | class not found vs compile inaccessible | exact paths, compiler/launcher diagnostics |
| E03 | build/test discovery | skipped test, assertion or compile failure | Maven logs, reports and negative control |
| E04 | promotion/overflow | silent truncation/wrap | boundary table and exact-arithmetic exception |
| E05 | binary vs decimal representation | rounding/scale mismatch | operation outputs and explicit rounding tests |
| E06 | boxing/unboxing and identity | null unboxing/cache assumption | compiled result, exception, contract caveat |
| E07 | reference-value copy/alias | mutation across boundary | before/after graph and assertion |
| E08 | initialization and construction | partially initialized object | ordered trace, invalid constructor test |
| E09 | access/static ownership | exposed state or mistaken final | compile matrix and mutation result |
| E10 | overload applicability | ambiguity/wrong selected signature | compiler diagnostics and selection output |
| E11 | runtime receiver dispatch | hidden field/static or invalid cast | call trace and compile/runtime evidence |
| E12 | equality/hash agreement | unstable mutable key | contract tests and lookup before/after |
| E13 | ownership/copy depth | mutation through alias | negative fixture then fixed tests |
| E14 | generated record contracts | shallow mutability/array equality | source, generated behavior and validation tests |
| E15 | propagation/cause | swallowed root failure | type/cause chain and stack trace |
| E16 | abrupt completion | finally masks primary result | path trace and actual outcome |
| E17 | deterministic resource close | partial acquisition/close failure | ordered events, primary/suppressed tree, close counts |
| E18 | instant vs local time | DST gap/overlap or nondeterminism | fixed-clock tests and actual zone rules |
| E19 | interval predicate | adjacency error/invalid interval | boundary and symmetry tests, negative control |
| E20 | integrated reservation contract | wrong resource matching/false concurrency claim | complete regression, exact source, limits |

Failure diagnosis pattern: reproduce bounded symptom → isolate compilation/runtime/domain/resource boundary → list at least two plausible hypotheses when meaningful → run discriminating evidence → explain causal mechanism → fix or choose alternative → rerun negative and positive cases → state remaining risk. Keep original fragile examples separate from default behavior. Never invent timing or memory values.

## 6. Visual knowledge map and interaction verification

The blueprint UI is a reader, not an execution simulator. Later lessons implement only meaningful visual models. The required conceptual representations are: source/class/artifact pipeline; namespace resolution; build feedback; numeric conversion/precision; boxed identity and unboxing; variable/object alias graph; initialization order; access/member ownership; overload candidate selection; receiver dispatch; equality/hash model; copy/ownership graph; record contract comparison; exception cause path; finally control flow; resource lifecycle and suppressed exceptions; local-vs-absolute timeline; interval inequalities; integrated reservation decision. Map each to its part above. For each, define deterministic model state, boundary/error fixtures, keyboard interaction if controls, semantic text equivalent, clear labels and desktop visual verification. Do not use a physical stack/heap drawing to imply JVM layout or use the hash sketch to claim exact implementation. Prefer continuous reading with diagrams near causal explanations and concise exercises rather than card-heavy dashboards.

## 7. Technical English, interview and retention plan

| Chapter | Spoken explanation progression | Interview/engineering transfer |
|---|---|---|
| C01 | Definition → mechanism; compiler/launcher/test | diagnose build and classpath, PR reproducibility |
| C02 | mechanism → application; conversions and aliases | code prediction, choose numeric and ownership contract |
| C03 | execution sequence → failure | unfamiliar overload/override and initialization trace |
| C04 | correctness → trade-off | design resource value object, review equality/copy PR |
| C05 | failure → evidence | trace exception, partial acquisition, cleanup review |
| C06 | application → trade-off and system limitation | derive overlap, zone ambiguity, explain booking invariant and concurrency limit |

After each part: predict one unfamiliar example before running; explain in 3–5 minutes without reading a script; answer one or two follow-ups; review the actual code/test evidence. Use answer → mechanism → example → failure/trade-off, state assumptions and distinguish knowledge vs uncertainty. Assess clarity, structure, audience, technical accuracy, spontaneous follow-up and comprehensibility separately; do not penalize accent. Provide model answer only after an attempt. For written-only response, spoken proficiency remains unassessed.

Coding companion: this cluster unlocks basic expression reasoning, small method implementation, input/edge-case tests and simple complexity vocabulary. Use 1–2 short Java tasks across each relevant week (e.g. safe range validation, equality contracts, interval intersection) with clarification, naive approach, complexity if relevant, tests and verbal reasoning. Collections/data structures/algorithmic strand A expands in 1.2; no full graph/DP or separate LLD project here. Review after 2–3 days, 1 week and 1 month; log errors, retest variants. No general English, podcasts, personal branding or hiring strategy (Course 4 owns those).

## 8. Cluster mastery and transfer assessment

Require independent learner attempts; do not issue prewritten answers. Suggested capstone:
1. Given an unfamiliar pair of classes and overloaded/overridden calls, predict compiler/runtime outcome and justify selection/dispatch; run and reconcile.
2. Given a value object with mutable nested data and inconsistent equality, identify defect, choose contract, implement correction, and show failed-before/passed-after tests.
3. Given two AutoCloseable resources and a primary body failure, trace acquisition/closure, primary/cause/suppressed evidence; diagnose an unfamiliar variation.
4. Given local booking times near a DST transition and adjacent/overlapping intervals, clarify offset/zone policy, derive valid half-open interval predicate and build boundary tests.
5. Review actual FacilityFlow checkpoint: explain valid state, resource identity, conflict decision, exact tests, negative controls and why concurrency/database guarantee is not yet established. Ask follow-up: what changes if two threads independently check availability?
6. Conduct a 5-minute project walkthrough, brief PR defense and unfamiliar technical follow-ups; separate technical knowledge and spoken delivery.

| Dimension | Criterion | Gate |
|---|---|---|
| Technical | exact execution mechanisms, guarantees, invariants, failure/alternatives, unfamiliar transfer | independent reasoning and correction; unresolved correctness gap blocks technical gate |
| Project | actual baseline, source/build/test, experiment evidence, justified architecture, handoff | required tests and evidence verified, no forced changes, exact SHA |
| Interview | clarification, code prediction, implementation, diagnosis, trade-off, follow-up | independent reasoning in unfamiliar case; assess timing only if appropriate |
| Communication | accuracy, structure, clarity, audience, follow-up, comprehensibility | score separately; no accent penalty or claim without spoken sample |

Criterion scale: 0 unassessed/insufficient evidence, 1 emerging, 2 correct with prompting, 3 independent, 4 transfers under unfamiliar constraints. Record criterion-level feedback and next exercise; no average that hides a correctness failure. Authored status, test status and human mastery are separate. A green CI is not learner mastery.

**Portfolio candidate:** private lab evidence by default; potential public artifact after technical/privacy review: immutable ResourceId and ReservationInterval contract, boundary tests, negative-case narrative and ADR explaining why half-open endpoints and defensive ownership matter. Other candidates: exception-suppression trace, build reproducibility guide. Distinguish learning project, controlled lab, hypothetical recommendation and actual professional experience. No mandatory publication and no fabricated production claim.

## 9. Effort, scheduling and coverage audit

Roadmap V5 estimates 25–35 technical hours for Cluster 1.1. This detailed expansion estimates 52–74.5 technical hours for study, implementation, experiments and verification, before extra speaking/interview/retrieval and separate governance setup. This is an explicit planning discrepancy, not a change to the roadmap or a guaranteed duration. Do not compress depth to meet the old estimate; learner may choose pacing after review. Reuse experiments across teaching and assessments. Suggested companion allowance 15–20% of total study time depending on need; calibrate from actual first parts. Optional enrichment: additional language puzzles, broader JDK variants, publishing/polish; required scope remains all parts. Do not skip verification to meet a date.

| V5 scope anchor | Exact coverage | Derived parts |
|---|---|---|
| 1.1.1 | compilation, packages, modules overview, source/class, entry, Maven, executable test, javac/java/JVM | 1.1.1–1.1.3 |
| 1.1.2 | primitives, conversion, overflow, floating-point/BigDecimal, boxing, null, references, alias, pass-by-value | 1.1.4–1.1.7 |
| 1.1.3 | construction, initialization order, static/instance, final, access, inheritance, overload, override, lifetime | 1.1.8–1.1.11 |
| 1.1.4 | identity/equality/hash, immutable values, records, defensive copying, shallow/deep immutability | 1.1.12–1.1.14 |
| 1.1.5 | checked/unchecked, cause chain, finally, suppression, AutoCloseable, ownership | 1.1.15–1.1.17 |
| 1.1.6 | java.time, Clock, Instant, zones/DST, duration, half-open interval, validation, reservation invariant | 1.1.18–1.1.20 |

Roadmap cross-cutting obligations: minimal plain-Java build (1.1.1–1.1.3); resource identity (1.1.7–1.1.14); immutable interval (1.1.19); deterministic Clock (1.1.18); reservation contract (1.1.20); overflow, alias, mutable key, initialization, cleanup and DST evidence (E04–E19); invalid interval/null/inconsistent equality/leak diagnostics (E06,E12,E17,E19); pass-by-value and interval explanation (1.1.7/1.1.19); value-object PR and dispatch/equality interview (1.1.10–1.1.14); portfolio classification and mastery (Sections 7–8). All six roadmap anchors mapped; this is scope coverage, not completed teaching or actual project evidence.

## 10. Execution handoff

**Next authorized preparatory step before lesson:** establish dual-repository execution contract, continuity recovery and project evolution records (roadmap Section 3). Confirm current repository reality and preserve existing reader. Do not initialize FacilityFlow in that governance-only step.

**First lesson after governance:** Part 1.1.1 — Source, compilation, launch and the first FacilityFlow checkpoint. Begin with repository-first preflight, verify actual JDK 25 target compatibility and pinned toolchain, create only minimal Maven/JUnit baseline, run compile/launch and first test including a safe negative example, freeze actual commit, author full Visual Textbook lesson and evidence-linked interactive learning, verify academy desktop gates, record actual PR/main SHAs and handoff to Part 1.1.2. Never claim project exists before the real commit. Use the part ID from this blueprint, not the similarly numbered roadmap scope anchor.

**Next-cluster dependency:** after Part 1.1.20 and assessment, Cluster 1.2 may evolve generic contracts, catalogs and collections using proven resource IDs/value semantics. Preserve all actual source and test baselines. Do not generate Cluster 1.2 or any lesson from this blueprint-only task.

Reference specifications for future execution: Oracle Java Language Specification and JVM Specification for the actual JDK, Java SE API docs for java.time, BigDecimal, AutoCloseable and Object, official Maven and JUnit docs for pinned versions. Inspect version-specific language features and actual runtime evidence; no selected exact release/library version is asserted here.
