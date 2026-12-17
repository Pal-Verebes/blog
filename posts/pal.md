# Process Autonomy Levels

## Before you read

Thank you for reading this blogpost. I value your time, therefore you won't find AI-generated text here.

Anyways:

I like to create and run workflows with AI. The problem is I don't really trust AI. So the question for me has been: Is there a way out there that truly is reliable and robust without human intervention? In my opinion it boils down to autonomy - hence Process Autonomy Levels (PAL).

Here is how I would categorize workflows:

## PAL 0: the Caveman
(AI denial - you are the workflow)

Grok big brained human! Grok no need no AI. Grok is workflow himself. AI only for agentic wizards trying to bewitch Grok brain. True craft done by own hands only.

nuff said!


## PAL 1: the Co-Op

Most people use AI like they play Halo Co-op with a trolling but motivated friend. Claude takes the driver's seat of a Warthog and you, manning the main gun, scream at it from the back. Your main task is to tell it to stop goofing around and drive to the correct part of the island while you are trying to neutralize whatever threats the game decides to throw at you.


![Meme: a futuristic pickup truck on a dirt road, one man at the wheel and another standing in the back manning a mounted machine gun. Caption: REAL GAME FOOTAGE.](img/pal-1.jpg)

Now imagine running multiple games at the same time and you hop in between them, pausing one and resuming the next. constantly.

At PAL 1 you have multiple claude sessions open and rotate between them giving each of them the next instructions. It is at first highly enjoyable working in parallel and you find yourself experiencing a climb in what a friend of mine calls the STALIN factor (It measures how much a newly gained power rises to your head). Anyways...

After riding the co-op seat with claude some drawbacks become apparent. You find yourself giving similar instructions or corrections with pretty much the same phrases like "Are you sure this is a real finding? prove it with a spike, if it still is an issue lets take a step back and find a KISS solution" blablableh. Iron rules alone are not sufficient for finding the truly correct and elegant designs.

And it waits for you - you have become the bottleneck somehow.

There is just so much mental capacity for any given person. To be a conductor for multiple highly intelligent but still somehow dumb robots who at any moment can decide to go rogue and drop the ball in a spectacular fashion takes its toll. People just don't have the appropriate caching mechanism for this many context switches.

Ok that's Level 1... aint nothing wrong with being on level 1 - I played Halo too.


## PAL 2: the Overlord and its Minions

You discover skills. Skills are essentially workflows. Claude invokes a skill and voila a huge swarm of agents with different tasks execute thine very bidding.
You begin to create Agents for all different tasks - Senior Dev, Tax Optimizer, Code Reviewer (I call mine Werner - if you read this: shoutout). Gone are the days where you needed to rely on your fingers typing asinine instructions and reminders. Just say "I want this fixed" and a skill is loaded with introducing so much KISS you are getting hickeys.


![Meme: an anime skeleton overlord in dark robes raising both hands, subtitled "Applaud my supreme power!". Caption: When you leave for a meeting and come back to finished work.](img/pal-2.jpg)

At this point I have to mention [superpowers](https://github.com/obra/superpowers). If you want to learn about AI agents in a really short time, have a look at how it handles skills and agents. One hidden gem is the test folder where you can see how they actually QA their skills. A really nice piece of engineering!

Ok so we got the best way to write skills and agents - we arrived at the top, correct?

Not quite... human intervention is still needed:

A perfectly written skill with seasoned agents sometimes deliver outstanding work and then sometimes makes abysmal decisions. You find people saying: "how bout stop complaining and just write better skills and use stronger models?" And then add an ai judge that checks the work that was produced and also have a judge that judges the judges and so on...

I would put to you: **this doth butter no parsnips**.

The strength of an AI Agent is its own flaw at the same time. It can "reason" its way out of any given rule. And inconsistency is really not something you want in a workflow. much less an autonomous one where there is no human in the loop anymore.

## PAL 3: Hookup culture

The claude harness provides hooks. Hooks are amazing!

Hooks are rules that get triggered by the harness and can achieve hard guardrails for any workflow.

The first hook usually created is one to block any git operations that an agent might take. We don't want AI to actually push some funny but highly offensive joke to the remote without our explicit involvement, right?

Hooks can be used to set up no go zones that are actually deterministic and can be customized to be agent specific. For example you can forbid a review Agent to write or edit a file without the need to tell the agent. The agent will simply be blocked by the harness itself.


![Meme: a lion and his cub sit on a cliff watching the sunrise over the savanna (Lion King). The lion is labelled HOOKS, the cub AI AGENT.](img/pal-3.jpg)

This opens up quite some nice opportunities for workflows:

You can "force" the agent to run the test stack with a stop hook (a stop hook gets triggered before an agent hands back to you). So essentially the tests will be run at the agent's last step whether the agent remembers to run them or not. If that test fails the session is still open and the agent can fix the issue using its already prepared and active context.
The opportunities are too many to state. You can log certain events consistently, reload iron rules into the context at steps when they need to be fresh send out emails at certain events...

Workflows that utilize a lot of hooks are more autonomous than ones that don't. That's why they get their own level.

Hooks guard single actions though, so the agent still decides the order and the type of the work. It can still skip a step or fake one.


## PAL 4: True Autonomy

Imagine a workflow that, once set up, does not need human involvement. You can be certain it doesn't skip a rule or even a step and just delivers a consistent baseline.
It is not about perfection but expectations. In case of workflows consistency is king. Even if the code in a given release is super small and the agent assures it can't break anything on production, I still want to be CERTAIN the tests are being executed even IF the code LGTM. I can't muster much faith that any given AI Agent will always do what is correct - all my remaining goodwill is consumed by humans already.

So... how could we achieve truly autonomous AI workflows?

Let's combine determinism with AI. Let's have a framework that forces the AI to take certain steps and more importantly to never skip some.
It should guide the WHAT and the WHEN and the Agents should just focus on the HOW. Let's utilize as many scripts and programmatic checks we can muster. Agents should be restricted as much as possible and enabled as much as necessary.

![Meme: the epic handshake, two muscular arms clasping hands. One arm is labelled Houses, the other Workflows, and the clasped hands Steps & Gates.](img/pal-4.jpg)

Here is my take on this problem and my attempt at PAL 4: [the xp-engine](xp-engine.html).


## Meno Mosso

So should we strive for True Autonomy all the time? For Humans, yes - for workflows, no. I don't think any of these levels are inherently better or worse. It just depends on what you need. It is fun after all to describe something in a chat window and have it made happen right before your very eyes - doesn't matter what Level you have fun with.
