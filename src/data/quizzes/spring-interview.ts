import type { InterviewGuide } from './types';

/** Spoken answers and the level bar, keyed by question id. `say` uses the explain format. */
export const springInterview: Record<string, InterviewGuide> = {
  'di-style': {
    say: `"For required dependencies I use constructor injection. The object cannot exist half-built, fields can be final, and tests can create it without a container."
"A very long constructor is a useful warning that the class does too much."`,
    signal: 'Design reasoning behind a convention.',
    average: 'Uses field injection with no reason.',
    good: 'Says constructor injection is recommended.',
    l5: 'Ties it to immutability, testability and how it surfaces circular dependencies.',
    l6: 'Connects it to module boundaries and fixes the design behind a cycle instead of hiding it with @Lazy.',
  },
  'proto-in-singleton': {
    say: `"Only one, because the singleton's dependencies are injected once, when it is created."
"If I need a fresh instance per use, I inject an ObjectProvider and ask it each time, or use method lookup."`,
    signal: 'Bean lifecycle and scope.',
    average: 'Expects a new one per call.',
    good: 'Says one.',
    l5: 'Explains why and gives a fix.',
    l6: 'Asks whether the state belongs in a bean at all, and notes the container does not destroy prototypes.',
  },
  'bfpp-bpp': {
    say: `"A BeanFactoryPostProcessor changes bean definitions before beans are created. A BeanPostProcessor acts on each instance around initialization."
"The second is where proxies are typically created."`,
    signal: 'Container internals.',
    average: 'Cannot separate them.',
    good: 'States definition versus instance.',
    l5: 'Gives examples such as placeholder resolution and AOP proxying.',
    l6: 'Uses it to debug ordering problems, like a bean created too early that misses proxying.',
  },
  'autoconfig-file': {
    say: `"Boot 3 reads them from the AutoConfiguration.imports file under META-INF/spring."
"Each class then uses conditions, so it backs off when the application defines its own bean."`,
    signal: 'Understanding how Boot extends itself.',
    average: 'Says annotations are scanned.',
    good: 'Names the file.',
    l5: 'Explains conditions and ordering.',
    l6: 'Describes designing an internal starter with safe defaults and a migration path.',
  },
  'why-bean-missing': {
    say: `"I check the conditions report, with --debug or the conditions actuator endpoint, before guessing."
"It shows which condition matched or failed, such as a missing class or an existing bean."`,
    signal: 'Methodical diagnosis.',
    average: 'Adds annotations until it works.',
    good: 'Names the report.',
    l5: 'Walks from symptom to condition to fix.',
    l6: 'Also secures the actuator endpoint and adds a context test so it cannot regress.',
  },
  springbootapp: {
    say: `"It combines configuration, auto-configuration and component scanning."
"Scanning starts at that class's package, so I keep it at the root."`,
    signal: 'Knowing what the framework does for you.',
    average: 'Says it starts the app.',
    good: 'Lists the three.',
    l5: 'Explains the package consequence.',
    l6: 'Discusses narrowing scanning and excluding auto-configurations to control startup and surprises.',
  },
  'config-precedence': {
    say: `"More specific, external sources win: command line over environment variables over profile files over the base file."
"When a value surprises me, I check the env or configprops endpoint to see its source."`,
    signal: 'Operating configuration safely.',
    average: 'Guesses.',
    good: 'Gives the order.',
    l5: 'Explains how to verify it.',
    l6: 'Sets a policy for secrets, validated typed properties and what may be overridden per environment.',
  },
  'created-status': {
    say: `"201 Created, with a Location header for the new resource."
"For work finished later I would return 202 with a status URL."`,
    signal: 'API design.',
    average: 'Returns 200.',
    good: 'Returns 201.',
    l5: 'Adds Location and error semantics.',
    l6: 'Covers idempotency keys for retried POSTs, conflicts and consistent error bodies.',
  },
  restclient: {
    say: `"For new blocking code I use RestClient. WebClient fits when I actually need reactive or streaming."
"I would not rewrite working RestTemplate code without a reason."`,
    signal: 'Choosing tools pragmatically.',
    average: 'Names any client.',
    good: 'Picks RestClient.',
    l5: 'Explains blocking versus reactive.',
    l6: 'Plans migration, shared timeouts and observability, and how virtual threads change the choice.',
  },
  'client-timeouts': {
    say: `"Without timeouts a slow dependency holds my threads and connections until my service stops responding."
"I set connect and read timeouts, then consider limited retries with backoff, only for safe operations, and a circuit breaker."`,
    signal: 'Failure thinking.',
    average: 'Relies on defaults.',
    good: 'Sets timeouts.',
    l5: 'Adds retries, breaker and bulkheads with reasons.',
    l6: 'Budgets deadlines across the call chain and prevents retry storms.',
  },
  'filter-order': {
    say: `"Filters run first, then the DispatcherServlet, then interceptors, then the controller."
"So I use filters for servlet-level concerns and interceptors when I need to know the handler."`,
    signal: 'Request lifecycle.',
    average: 'Mixes the layers.',
    good: 'Gets the order.',
    l5: 'Chooses the right hook for a task.',
    l6: 'Covers where exceptions are handled, since controller advice does not catch most filter errors.',
  },
  'tx-ignored': {
    say: `"@Transactional works through a proxy. A call from the same object bypasses it."
"I move the method to another bean, or use TransactionTemplate for explicit control."`,
    signal: 'Proxy-based AOP.',
    average: 'Cannot explain.',
    good: 'Says self-invocation.',
    l5: 'Explains the proxy and offers fixes.',
    l6: 'Generalizes to @Async and @Cacheable and adds tests that verify rollback.',
  },
  'tx-default-rollback': {
    say: `"By default unchecked exceptions and errors roll back; checked exceptions do not."
"I set rollbackFor when a checked exception should undo the work."`,
    signal: 'Data integrity.',
    average: 'Assumes all roll back.',
    good: 'States the default.',
    l5: 'Mentions rollbackFor and swallowed exceptions.',
    l6: 'Discusses propagation, rollback-only surprises and consistency across services.',
  },
  'security-chain': {
    say: `"I declare a SecurityFilterChain bean with the lambda DSL, and deny by default."
"The more specific matchers go first."`,
    signal: 'Secure configuration.',
    average: 'Uses the removed adapter class.',
    good: 'Writes the bean.',
    l5: 'Orders rules and separates authentication from authorization.',
    l6: 'Designs multiple chains, method-level checks and tests for denied access.',
  },
  'csrf-api': {
    say: `"CSRF abuses credentials the browser sends automatically. With bearer tokens in a header that does not happen, so I can disable it."
"If cookies carry authentication, I keep protection on."`,
    signal: 'Understanding the threat, not the setting.',
    average: 'Always disables it.',
    good: 'Says it depends on stateless APIs.',
    l5: 'Explains the attack mechanism.',
    l6: 'Weighs token storage and XSS risk, SameSite cookies and CORS limits.',
  },
  'scheduled-multi': {
    say: `"Each instance has its own scheduler, so the job runs three times."
"I make the job idempotent and add a distributed lock such as ShedLock, or move scheduling to one external scheduler."`,
    signal: 'Distributed systems awareness.',
    average: 'Assumes once.',
    good: 'Says three times.',
    l5: 'Proposes a lock and idempotency.',
    l6: 'Discusses lock expiry, long pauses, missed runs and fencing.',
  },
  'boot3-baseline': {
    say: `"The two big changes are Java 17 as the minimum and the move from javax to jakarta packages."
"I would upgrade to the latest 2.7 first and clear deprecations."`,
    signal: 'Planning upgrades.',
    average: 'Says new features.',
    good: 'Names both.',
    l5: 'Describes a stepwise migration and dependency checks.',
    l6: 'Plans rollout across many services with automated rewrites, canaries and rollback.',
  },
  'boot4-spring7': {
    say: `"Boot 4.0 is built on Spring Framework 7."
"Before upgrading I read the migration guide and check that my libraries support it."`,
    signal: 'Keeping current responsibly.',
    average: 'Does not know.',
    good: 'Answers correctly.',
    l5: 'Adds how they would validate an upgrade.',
    l6: 'Sets an upgrade cadence tied to support windows.',
  },
};
