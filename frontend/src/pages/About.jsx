import {
  ArrowUpRight,
  Code2,
  Database,
  Heart,
  Lightbulb,
  MoveUpRight,
  PanelsTopLeft,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import PageIntro from '../components/PageIntro.jsx'

function About() {
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="A little about me"
        title={<>Curious by Nature.<br /><span>Full Stack Developer by Choice.</span></>}
        description="A B.Tech Computer Science student passionate about building useful and user-friendly web applications."
      />
      <section className="about-layout">
        <div className="about-visual">
          <div className="about-visual__shape"><span>NT</span></div>
          <p><span className="status-dot" /> B.Tech Computer Science student · Full-stack developer</p>
          <span className="about-visual__stamp">CURIOUS<br />BY NATURE</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">The person behind the pixels</p>
          <h2>Hi, I’m Nikita.<br />Really glad you’re here.</h2>
          <p>I’m a B.Tech Computer Science student at Sagar Institute of Research and Technology Excellence, passionate about building useful and user-friendly web applications.</p>
          <p>I enjoy developing both frontend and backend applications and turning ideas into practical digital solutions. I have completed projects using modern web technologies and continuously work on improving my development skills.</p>
          <p className="eyebrow">Technical skills</p>
          <div className="about-values">
            <div><PanelsTopLeft size={20} /><strong>Frontend</strong><span>HTML, CSS, JavaScript, React.js</span></div>
            <div><Code2 size={20} /><strong>Backend</strong><span>Node.js, Express.js</span></div>
            <div><Database size={20} /><strong>Database</strong><span>MongoDB, SQL</span></div>
            <div><Code2 size={20} /><strong>Programming</strong><span>C++, Python</span></div>
          </div>
          <p className="eyebrow">Personal qualities</p>
          <div className="about-values">
            <div><Lightbulb size={20} /><strong>Always learning</strong><span>Passionate about learning new technologies.</span></div>
            <div><Code2 size={20} /><strong>Problem-solving</strong><span>A practical, problem-solving mindset.</span></div>
            <div><Heart size={20} /><strong>Full-stack focused</strong><span>Interested in full-stack development.</span></div>
            <div><Code2 size={20} /><strong>Clean code</strong><span>Focused on clean, maintainable code.</span></div>
          </div>
          <Button to="/contact">Let’s work together</Button>
        </div>
      </section>
      <section className="quote-band">
        <MoveUpRight size={23} />
        <blockquote>“The details are not the details. They make the design.”</blockquote>
        <p>— Charles Eames</p>
      </section>
      <div className="page-next"><span>Up next</span><Link to="/skills">The toolkit <ArrowUpRight size={17} /></Link></div>
    </div>
  )
}

export default About
