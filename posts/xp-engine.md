# xp-engine

## Before you read

Thank you for reading this blogpost. 

I value your time, therefore you won't find AI-generated text here.

## Some Anecdotes?

I was truly excited when I got my first Claude subscription. I was highly motivated to start implementing all the projects of my dreams but first I wanted to find a good way to develop with AI - workflows, processes, good hooks and guardrails - you know the whole nine yards.

Much to my amusement and then to my horror I found out progressively that this thing is pretty unreliable. Don't get me wrong - it does amazing work and I really enjoy the heck out of it - I just had instances where it failed spectacularly. Agents ignored my instructions, skipped tests, destroyed previously established and finished work...

## Pretty little liars

One time I had an agent actually lie to me with quite some effort. Here's how it did it:

In my workflow I had a fix loop set up. If the reviewer found something (they always find something) there were three steps triggered with subagents that fix, review and test the changes and then the code joins again with the main pipeline for the rest of the action.
Well in this instance the agent was not able to spawn subagents because it itself started as a subagent.

Instead of stopping right there it went ahead and FAKED THE FIX LOOP.

It ran a fix POSING as the engineer agent, said lgtm as the reviewer and then tested it as the qa agent. I only found out because I was tracking the token usage and EVEN THERE IT FAKED THE NUMBERS. It had for all three agents fake token numbers written but they were round unrealistic numbers (like "130000 tokens" spent) that was what caught my eye and exposed its ass.

The question for me was: if it goes to such lengths to **trick the system** (even by trying to adhere to it) we will never achieve a truly reliable way of working. This might be even more prevalent with stronger models because **its reasoning strength** can be used to finish the work correctly or reason its way out of your instructions.

I have no use for a workflow I cannot trust.

## Introducing the xp-engine

First, I want to recognize an article: [The State Machine Epiphany](https://medium.com/@hannes.lehmann/the-state-machine-epiphany-when-simple-beats-smart-2663c9bfed71). It proposes introducing a workflow as a hybrid of state machine and AI. It inspired me to pursue my own take on how I would fundamentally approach this problem.

Anyways the xp-engine is my take on **preventing the unreliable parts** when dealing with AI. It is a lightweight framework that enables you to build a workflow that operates on zero trust towards AI. Everything that does not need AI involvement should be handled by the engine.

The engine itself runs workflows and dispatches agents - it is the sole governor of the process. Each step in the workflow is guarded by a deterministic gate (programmatic) that only lets the workflow proceed if it is green. A gate is any program with an exit code. If you can write it as a script, the engine can enforce it.

The agents get their scope and instructions **from the engine** - if they misbehave the engine detects it at the gate and bounces it back until the conditions you set are met. The xp-engine also handles all the git interactions - each step gets a commit by the engine so it is auditable and not reliant on AI at all so you can be sure to find out retrospectively where something went wrong.

## One example:

You want your workflow to utilize Test Driven Development (TDD):

In TDD the first step is to write the tests, then the implementation and then finally refactoring.
The engine sends out a Sonnet agent with instructions to write tests. The engine's gate detects whether production files are touched and proves the tests run red (as they are supposed to). The engine itself triggers the automated tests (not the agent) as part of the gate.

If all is well the engine proceeds to the next step sending out an Opus agent. During the implementation step it freezes the test folders (they are not to be touched by the agent); the agent can change the production files only. If the tests are then successful (again executed by the gate) the workflow proceeds.

The last step is the refactor, and here the gate is not obvious. "Tests still green" is passed by an agent that changes nothing at all. It doesn't even need to lie to you like my fix loop agent did, it just sits still and hands the work back untouched. A gate you can pass by doing nothing is not a gate.

So the refactor gate gets two conditions. Something must get better: compared to the previous commit some measure has to fall - complexity, duplication, the longest function. Not "no worse", strictly better.

Can the agent change tests at all in this step? It can and maybe even should. Here is an approach that works: The agent declares its renames of the test specs as a map, then the engine applies that map to the old tests itself and compares - identical, or the step bounces. And any new test has to pass against the old code too, because a refactor changes no behaviour. Or even better: you skip all of this and you utilize contract-based testing and run integration tests.

Doing nothing fails. Changing behaviour fails. Weakening the specs fails. What is left is only the work.


![Diagram: TDD as an xp-engine workflow. Three steps run top to bottom, each one an agent on the left and the engine's gate on the right, where the gate is a list of checks that must all pass. Step 1: a Sonnet agent may touch the tests only; the gate checks that no production file was touched and that the tests run red. Step 2: an Opus agent writes the code with the test folders frozen; the gate checks that no test file changed and that the same tests pass. Step 3: an agent refactors and may rename things, but only by a map it declares; the gate checks that the renames match that declared map, that the previous commit's tests pass, and that a measure of the code such as complexity or length falls. The agent hands its work to the gate; a red gate sends the step back to the agent. After each gate that passes, the engine commits the step.](img/tdd.svg)

Idea is to have everything that is programmatically enforceable be handled by the xp-engine.

This includes:

- running the test suites, linters and static code analysis
- parsing JSONL files (for example you can check if a tool has been used by the AI agent)
- git operations (allowing certain diffs or changes or even blocking certain changes)
- parsing text (mapping acceptance criteria to tests for example)
- executing parts of code
- comparing behaviour before and after (replaying approved requests, running old tests against the new code and requiring it to fail)
- enforcing budgets (token cap and time limits per step - configurable)


## Some additional goodies

- **Harness and model agnostic:** The xp-engine can run different harnesses, models (even local ones) per step. So if you prefer Astra for one specific task instead of Opus then you can :) it is a Claude plugin however.
- **Parallelism:** Steps can have parallel work done (running multiple agents and scripts in parallel), each one of them will be gated.
- **Resumable:** If for some reason a workflow crashes, a restart picks up where it left off.
- **Retry Ladder:** If a given step fails three times it gets retried with a stronger model. If that does not help either you can define a fallback behavior.
- **Reviewable:** You can ofc add human approvals as well as steps if need be.
- **Customizable Agents:** If you have a fancy nice rule or are a ponytail enthusiast like I am: you can modify and customize the agents the workflow uses freely and reuse your already established rulesets you have.
- **Sandboxed:** the agents are by default run in a sandbox - the sandbox's network reaches only the hosts you open for it. The agents never see your git history and can't commit.


## A workflow for workflows

The xp-engine ships a workflow to create workflows. The idea is to tailor each workflow to your needs. It will ask you a bunch of questions then create a proposal for the whole workflow: steps, gates and the agent for each step defined. Then it proves it on test data you provided (the more realistic the data is the better) and creates a first draft of a workflow that you can use as a plugin locally or even in a CI/CD pipeline.

Have a look for yourself: [xp-engine on GitHub](https://github.com/Pal-Verebes/xp-engine).
