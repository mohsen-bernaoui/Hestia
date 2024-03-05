import BahaEddine from "../../images/team/BahaEddine.jpg"
import CVBaha from "../../images/team/CVBaha.jpg"
import Mohsen from "../../images/team/Mohsen.jpg"
import TeamMemberCard from "./TeamMemberCard";
import {useState} from "react";

const TeamCard = () => {
    const [isPopoverVisible, setPopoverVisible] = useState(false);
    const isSmallScreen = window.innerWidth < 768;
    const popoverWidth = 132.5;
    const description = "Hestia takes pride not just in cutting-edge web development, " +
        "but also in the exceptional skills and expertise of its team members. " +
        "Our collective efforts are dedicated to a project aimed at streamlining the job-seeking process, " +
        "with a focus on creating innovative solutions for a seamless experience in the employment landscape. " +
        "Together, we bring forth a blend of creativity, " +
        "technical proficiency, and a passion for making a meaningful impact in the world of web development"
    const handleMouseEnter = () => {
        setPopoverVisible(true);
    };

    const handleMouseLeave = () => {
        setPopoverVisible(false);
    };
    return (
        <div className="py-20 bg-gray-50 item">
            <div className="container mx-auto px-6 md:px-12 xl:px-12">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-center text-2xl text-gray-900 font-bold md:text-4xl">Meet our team!</h2>
                    <p className="text-gray-600 lg:mx-auto">{description}</p>
                </div>
                <div className="grid gap-6 items-center md:grid-cols-5">
                    <div className="relative inline-block" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                    <div data-popover-target="popover-right" data-popover-placement="right">
                    <TeamMemberCard
                        name="Baha Eddine Dridi"
                        role="Scrum Master"
                        imageUrl={BahaEddine}
                    />
                    </div>
                    {isPopoverVisible && (
                        <div
                            role="tooltip"
                            className="absolute z-10 inline-block md:w-132.5 text-sm text-gray-500 transition-opacity
                            duration-300 bg-gray-3 dark:bg-black border border-gray-200 rounded-lg shadow-sm opacity-100"
                            style={{
                                left: isSmallScreen ? '50%' : '100%',
                                transform: isSmallScreen ? 'translateX(-50%)' : 'translateY(-50%)',
                                top: '50%',
                                marginTop: `-${popoverWidth / 2}px`,
                            }}
                        >

                            <div className="px-3 py-2">
                                <img src={CVBaha} alt={CVBaha}/>
                                <p>Connect with me!</p>
                                <div className="flex items-center gap-4">
                                    <a href="https://www.facebook.com/profile.php?id=100082227907464" target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-facebook-square text-2xl text-blue-500 hover:text-blue-700"></i>
                                    </a>
                                    <a href="https://github.com/BahaEddinDridi" target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-github-square text-2xl text-gray-800 hover:text-gray-600"></i>
                                    </a>
                                    <a href="https://www.linkedin.com/in/baha-eddine-dridi-88b039203/" target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-linkedin text-2xl text-blue-600 hover:text-blue-800"></i>
                                    </a>
                                </div>
                            </div>

                        </div>
                    )}
                    </div>
                    <TeamMemberCard
                        name="Farah Zekri"
                        role="Full-Stack Developer"
                        imageUrl
                    />
                    <TeamMemberCard
                        name="Mohsen Barnaoui"
                        role="Team Leader"
                        imageUrl={Mohsen}
                    />
                    <TeamMemberCard
                        name="Oumaima Fersi"
                        role="Full-Stack Developer"
                        imageUrl
                    />
                    <TeamMemberCard
                        name="Sarrah Touhami"
                        role="Product Owner"
                        imageUrl
                    />
                </div>
            </div>
        </div>

    );
}

export default TeamCard;