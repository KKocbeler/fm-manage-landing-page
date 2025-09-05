import { useEffect, useState } from 'react';
import './Main.scss';

const features = [
  {
    id: "01",
    title: "Track company-wide progress",
    desc: "See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way down to the smallest of details. Never lose sight of the bigger picture again."
  },
  {
    id: "02",
    title: "Advanced built-in reports",
    desc: "Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed."
  },
  {
    id: "03",
    title: "Everything you need in one place",
    desc: "Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution."
  }
];

const comments = [
  {
    name: "Anisha Li",
    desc: "Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.",
    img: "/images/avatar-anisha.png"
  },
  {
    name: "Ali Bravo",
    desc: "We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.",
    img: "/images/avatar-ali.png"
  },
  {
    name: "Richard Watts",
    desc: "Manage allows us to provide structure and process. It keeps us organized and focused. I can’t stop recommending them to everyone I talk to!",
    img: "/images/avatar-richard.png"
  },
  {
    name: "Shanai Gough",
    desc: "Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without being intrusive.",
    img: "/images/avatar-shanai.png"
  }
];
const Main = () => {
    const [isDesktop, setIsDesktop] = useState(false)
    const [activeComment, setActiveComment] = useState(0);

    useEffect(() => {
        const checkSize = () => {
            if(window.innerWidth > 768) {
                setIsDesktop(true)
            } else {
                setIsDesktop(false)
            }
            
        }
        checkSize()
        window.addEventListener("resize", checkSize)

        return () => (
            window.removeEventListener("resize", checkSize)
        )
    }, [])
    return (
        <main>
            <section className="first container">
                <div className="f-left">
                    <h2>Bring everyone together to build better products.</h2>
                    <p>
                        Manage makes it simple for software teams to plan day-to-day 
                        tasks while keeping the larger team goals in view.
                    </p>
                    <div className="get-started">
                        <a href="#">Get Started</a>
                    </div>
                </div>
                <div className="f-right">
                    <img src="/images/illustration-intro.svg" alt="Illustration intro" />
                </div>
            </section>
            <section className='second container'>
                <div className="s-left">
                    <h2>What’s different about Manage?</h2>
                    <p>  
                        Manage provides all the functionality your team needs, without 
                        the complexity. Our software is tailor-made for modern digital 
                        product teams.
                    </p>
                </div>
                <div className="s-right">
                    {
                        features.map(feature => (
                        <div className="feature">
                            <div className="feature__title">
                                <span>{feature.id}</span>   
                                <h3 className="title">{feature.title}</h3>
                            </div>
                            <p>{feature.desc}</p>
                        </div>
                        ))
                    }
                </div>
            </section>
            <section className='third'>
                <h2>What they've said</h2>
                <div className="comments">
                    {
                        isDesktop ? (
                            comments.slice(0, 3).map(comment => (
                                <div className="comment">
                                    <div className="comment__img">
                                        <img src={comment.img} alt={comment.name} />
                                    </div>
                                    <h3>{comment.name}</h3>
                                    <p>{comment.desc}</p>
                                </div>
                            ))
                        ) : (
                            <div className="comment">
                                <div className="comment__img">
                                    <img src={comments[activeComment].img} alt={comments[activeComment].name}/>
                                </div>
                                <h3>{comments[activeComment].name}</h3>
                                <p>{comments[activeComment].desc}</p>
                            </div>
                        )
                    }    
                </div>
                {
                    (!isDesktop) && (
                        <div className="comment-dots">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div className={`dot ${activeComment === i ? "active" : ""}`} key={i} onClick={() => setActiveComment(i)}></div>
                            ))}
                        </div>
                    )
                }
                <div className="get-started">
                    <a href="#">Get Started</a>
                </div>  
            </section>
        </main>
    )
}

export default Main