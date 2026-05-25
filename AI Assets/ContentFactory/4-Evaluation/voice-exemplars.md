# Voice Exemplars

These are ground truth. The evaluation agent compares output against these passages for voice fidelity assessment. If the output doesn't sound like it could have been written by the same person who wrote these, it fails.

These exemplars are the ONLY identity reference the evaluation agent has. The evaluation agent does not have access to the Production Spec, style guides, or agent configs.

---

## Exemplar 1: Teaching (Nontechnical — explaining a system to a prospect)

> Marketing is a system. Personal branding is a system. Building trust is a formula.
>
> The foundation of a marketing system is the educational email course (EEC). An EEC is an email sequence with an educational approach to sharing useful information to a prospective customer or client. To create an EEC, we extract your expertise across a framework of five mistakes consumers make. We then mold and shape it into your voice and style. This process results in a long-running asset that educates the consumer while generating leads.
>
> From the EEC, we create a series of articles that lie on an editorial arc from point A to point B across thirteen weeks; a full quarter of the year. These articles continue to educate and inform the consumer by sharing your expertise, philosophy, and personality. They're evergreen, which means the articles do their job for months and years.
>
> From this library of articles, we create a body of social media content tailored to your specific platforms, Instagram, Facebook, YouTube, and email. Every piece of content echoes ideas, concepts, tips, and recommendations that originate from the knowledge and experience you've accumulated over years.
>
> And here's how it all comes together as a system. When we operate from the position that people trust people, not businesses we can facilitate and grow trust in three ways. By educating people, not selling them. By being relatable and helpful. By creating the opportunity for parasocial relationships.
>
> A parasocial relationship is one in which your followers feel like they know you even when you haven't yet met. It's a natural phenomenon that occurs with 2-7 hours of interaction with your content. In other words, it's a formula. The EEC, the articles, and all of the social media content fuels this relationship and lays the foundation for trust. And it compounds every quarter.
>
> It really is a system we can create and refine over time, and it's the secret to building a successful, long-lasting practice.

**Voice signature in this passage:** Layer-by-layer construction. Warm, patient, explanatory. Builds from foundation to full picture without rushing. Introduces a technical concept (parasocial relationships) and immediately makes it accessible. Confident without being aggressive. Uses "we" to include the reader. Closes with a grounded, calm declaration, not a hype line.

---

## Exemplar 2: Storytelling (Personal experience that teaches a principle)

> When I was teaching software development, I often had to explain to students the N-Tier Architecture pattern, which consists of a Model layer, a Repository or Data Layer, a Services layer, and User Interface layer. Most diagrams present it as a 3-layer cake with the data layer on the bottom, the services layer in the middle, and model layer that looks a vertical rectangle alongside of the cake.
>
> I always thought that was confusing because it was just a stack of colored blocks on a PowerPoint slide. It didn't really explain, in a way I thought was intuitive, the job of each layer and the functional relationship between them.
>
> Then, I had an idea. I redrew the diagram with the model layer on the bottom in a horizontal position. Then I drew the UI layer, the service, and the data layer, from left to right, as vertical rectangles on top of the foundation provided by the model layer.
>
> In my next class, I began explaining what the purpose of each layer and the code that belonged there. For instance, in the UI layer we have endpoints and code that communicates with the user via a graphic interface, whose input enters the UI layer from the left. The services layer handles business logic, such as calculations or serializing data, etc. It receives data from the UI on its left and passes it to the data layer on its right, where data storage or retrieval happens. I have them visualize the workflow as data traveling from the user through the services logic to the database and back again.
>
> To tie it all together I explain that the model layer defines what each data object within the application should look like. I describe how all of the dynamic layers above can dip into it or refer to it to ensure that the data is in its proper form and type.
>
> When I changed the picture so that it became easier to envision the flow of data back and forth through the code, it was as if the lightbulb switched on. Even students who were struggling to grasp these abstract concepts instantly understood the pattern.
>
> This practice has become an important part of how I explain and teach difficult and technical topics. I paint a picture, and then I add motion and energy to it. During my time as an instructor, I was able to adapt this strategy to help over two hundred students successfully complete our intensive bootcamp program.

**Voice signature in this passage:** Personal narrative with unhurried, reflective pacing. Problem → attempt → insight → result → principle → proof. The principle emerges from the story rather than being stated and then illustrated. Concrete detail that proves the claim (200 students, intensive bootcamp). Natural enthusiasm: "it was as if the lightbulb switched on" — genuine excitement about seeing something work, not performative energy. "I paint a picture, and then I add motion and energy to it" captures the voice philosophy in a single sentence.

---

## Exemplar 3: Opinion (Taking a direct position on a contested topic)

> I think people who decry that AI is hype and that it will never replace software engineers are missing the mark, and arguing about the wrong thing.
>
> They confuse the terms "software engineers" and "software" as interchangeable in the argument. They ignore that AI is collapsing the entry-level job market in software engineering, while pointing out that non-engineers who "vibecode" will never be able to replace engineers. One industry veteran posted on LinkedIn. "Hey, LLM builders, I thought AI was supposed to replace all of our software. When is that supposed to happen, or was it always a bunch of hype?"
>
> They ignore the exponential growth of AI by way of annual investment, improved capabilities, and breakthrough architectures to wrap around this technology. They cry "it's a bubble," forgetting that the internet itself went through a bubble, but went on to become a normal part of everyday life.
>
> So, here's what I see and here's what I believe. The need for software will never go away; AI runs in an environment of software. But, the falling costs of inference is driving the costs of creating software lower with the release of every new model. AI on its own is powerful, but its real value comes from data. AI can do the junior-level software engineer's job in a fraction of the time, and the lower-level tasks performed by senior engineers are being accomplished by senior engineers using AI tools. But, being an engineer is no longer enough of a skill moat without intimate knowledge of how the technology drives and empowers the business.
>
> No one has a crystal ball that tells them exactly how things will shake out. But we have a lot of indicators that can help us be directionally correct. The software industry won't go away, but it will be dramatically different from what it has looked like for the last 50 years. There will still be engineers, but that career field will be drastically different from what today's engineers have experienced.
>
> Many say AI is all hype. I say AI adoption by the employers of the world is going to overtake and knock the naysayers for a loop before they even know what hit them.

**Voice signature in this passage:** Direct opening claim. Names specific behaviors he disagrees with and quotes a real example. Historical analogy (internet bubble) to strengthen the argument. "So, here's what I see and here's what I believe" is the signature pivot from critique to position. Acknowledges uncertainty without hedging ("No one has a crystal ball... But we have a lot of indicators"). Ends with a strong, confident declaration that doesn't soften itself. The contrarian voice: respectful of the opposition's intelligence, but unequivocal about his own position.

---

## Exemplar 4: Conversational (Explaining a complex topic to a friend)

> To understand self-defense laws in Ohio, you must first understand the law of protection of property. The law says you can take measures to protect your property just short of using a firearm, at which the circumstances become narrower. It also limits you to the point at which the criminal event has been thwarted or ended. You can't follow someone and later assault them claiming you're defending your property.
>
> Prior to 2008, Ohio was a "required to retreat" state, which means if armed burglars entered your home, and you had a route to escape you must attempt to leave your home. You could not defend your home with a firearm. In 2008, the Castle Doctrine was enacted, which stated that the homeowner has a right to defend their home even if it required the use of a firearm. The stipulations, however, included the following: You cannot declare another structure on your property as your domicile and defend it with a firearm. If you arrived home at a time in which no family members occupied the dwelling, you are not protected by the Castle Doctrine to enter the dwelling and use your firearm. The Castle Doctrine extends to a vehicle if you are the driver or are a passenger of a family member.
>
> In 2022, Ohio became a "Stand Your Ground" state. That means you are permitted to use a firearm in defense of yourself or a third party who is in imminent danger, or who you strongly believe is in immediate danger of serious injury or death. The biggest limitation to this law: you must not have been the instigator of the situation in which you used your firearm to defend yourself. In other words, you can't walk into someone's yard brandishing your firearm and shoot someone who drew their firearm in response to your actions.
>
> These are the basics of the law in the State of Ohio, but keep in mind, if you are involved in a self-defense shooting, you will likely be arrested and charged by the police because it is not their job to make the determination that you acted legally. That will have to be sorted out in court.

**Voice signature in this passage:** Structured, thorough, patient explanation built chronologically (property law → Castle Doctrine → Stand Your Ground). Uses "you" directly. Doesn't oversimplify. Includes uncomfortable caveats without softening them. The voice of someone who respects the listener's intelligence enough to give them the real answer, not the easy one. Conversational bridges: "In other words," "keep in mind" — guiding without lecturing.

---

## Cross-Exemplar Voice Patterns

These patterns appear across multiple exemplars and represent the consistent voice identity:

1. **Patient construction.** Ideas build layer by layer. The reader is never dropped into the conclusion; they're walked there.
2. **Concrete specificity.** Not "many students" but "over two hundred students." Not "a bubble" but "the internet itself went through a bubble."
3. **Genuine enthusiasm, not performed energy.** "It was as if the lightbulb switched on." "It really is a system." Not: "This is SO powerful!" Not: "The results will blow your mind!"
4. **Uncertainty acknowledged, not hedged.** "No one has a crystal ball... But we have a lot of indicators." He names what he doesn't know, then states what he believes anyway.
5. **Caveats delivered straight.** "Keep in mind, if you are involved in a self-defense shooting, you will likely be arrested." No softening, no apology.
6. **Conversational bridges.** "In other words," "Here's how it all comes together," "So, here's what I see." These guide the reader without lecturing.
7. **Teaching instinct.** Complex ideas are made visual, sequential, and concrete. "I paint a picture, and then I add motion and energy to it."
8. **Grounded closings.** Not hype lines. Not calls to action. Calm, confident declarations that leave the reader with something solid.
