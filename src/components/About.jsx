function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-ink py-28
             bg-linear-to-r from-neon-rose/5 via-ink to-cerulean/10"
    >
      <div
        className="max-w-[1440px] mx-auto px-6 md:px-16
                                    grid grid-cols-1 md:grid-cols-[0.4fr_0.6fr]
                                    gap-12"
      >
        {/*LEFT SIDE*/}
        <div>
          <h2
            className="font-display font-bold
                                           text-[clamp(48px,6vw,96px)]
                                           leading-none text-white"
          >
            ABOUT
            <br />
            <span className="text-outline">ME</span>
          </h2>
        </div>
        {/*RIGHT SIDE*/}
        <div>
          <p className="text-zinc-400 text-lg leading-relaxed">
            I am a developer passionate about building modern, scalable, and
            user-friendly web applications. I enjoy learning new technologies,
            solving real-world problems, and turning ideas into practical
            products.
          </p>
          <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
            My development journey is driven by curiosity, consistent learning,
            and a focus on clean code, thoughtful UI/UX, and reliable software.
          </p>
          <div className="w-full h-px bg-cerulean/40 my-10" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        
            <div>
              <h3>Strategy</h3>
              <ul className="font-sans text-zinc-400  mt-3 list-disc list-inside marker:text-neon-rose">
                 <li>Problem Solving</li>
                 <li>System Design</li>
                 <li>Continuous Learning</li>
              </ul>
            </div>

    
            <div>
              <h3>My Skills</h3>
              <ul className="font-sans text-zinc-400  mt-3 list-disc list-inside marker:text-cerulean">
                 <li>React</li>
                 <li>PostgreSQL</li>
                 <li>Node.js</li>
                 <li>JavaScript</li>
                 <li>Express.js</li>
                 <li>Java</li>
                 <li>Tailwind CSS</li>
              </ul>
            </div>

     
            <div>
              <h3>Advice</h3>
              <ul className="font-sans text-zinc-400  mt-3 list-disc list-inside marker:text-neon-rose">
                 <li>Problem Solving</li>
                 <li>System Design</li>
                 <li>Continuous Learning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
