import BahaEddine from "../../images/team/BahaEddine.jpg"

const TeamCard = () => {
    return (
        <div className="py-20 bg-gray-50 item">
            <div className="container mx-auto px-6 md:px-12 xl:px-32">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-center text-2xl text-gray-900 font-bold md:text-4xl">Tailus blocks leadership</h2>
                    <p className="text-gray-600 lg:w-8/12 lg:mx-auto">Tailus prides itself not only on award-winning technology, but also on the talent of its people of some of the brightest minds and most experienced executives in business.</p>
                </div>
                <div className="grid gap-2 items-center md:grid-cols-5">
                <div className="relative group space-y-4 text-center">
                    <img
                        className="w-56 h-64 md:w-64 md:h-64 mx-auto object-cover transition-transform transform-gpu hover:scale-110"
                        src={BahaEddine}
                        alt="Baha Eddine"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    flex items-center justify-center" style={{ top: '70%' }}>
                        <div className="absolute inset-0 text-white text-center opacity-0 group-hover:opacity-100
                        transition-opacity duration-300">
                            <h4 className="text-lg font-semibold">Baha Eddine</h4>
                            <span className="block text-sm">CEO-Founder</span>
                        </div>
                    </div>
                </div>
                    <div className="relative group space-y-4 text-center">
                        <img
                            className="w-56 h-64 md:w-64 md:h-64 mx-auto object-cover transition-transform transform-gpu hover:scale-110"
                            src={BahaEddine}
                            alt="Baha Eddine"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    flex items-center justify-center" style={{ top: '70%' }}>
                            <div className="absolute inset-0 text-white text-center opacity-0 group-hover:opacity-100
                        transition-opacity duration-300">
                                <h4 className="text-lg font-semibold">Baha Eddine</h4>
                                <span className="block text-sm">CEO-Founder</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative group space-y-4 text-center">
                        <img
                            className="w-56 h-64 md:w-64 md:h-64 mx-auto object-cover transition-transform transform-gpu hover:scale-110"
                            src={BahaEddine}
                            alt="Baha Eddine"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    flex items-center justify-center" style={{ top: '70%' }}>
                            <div className="absolute inset-0 text-white text-center opacity-0 group-hover:opacity-100
                        transition-opacity duration-300">
                                <h4 className="text-lg font-semibold">Baha Eddine</h4>
                                <span className="block text-sm">CEO-Founder</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative group space-y-4 text-center">
                        <img
                            className="w-56 h-64 md:w-64 md:h-64 mx-auto object-cover transition-transform transform-gpu hover:scale-110"
                            src={BahaEddine}
                            alt="Baha Eddine"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    flex items-center justify-center" style={{ top: '70%' }}>
                            <div className="absolute inset-0 text-white text-center opacity-0 group-hover:opacity-100
                        transition-opacity duration-300">
                                <h4 className="text-lg font-semibold">Baha Eddine</h4>
                                <span className="block text-sm">CEO-Founder</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative group space-y-4 text-center">
                        <img
                            className="w-56 h-64 md:w-64 md:h-64 mx-auto object-cover transition-transform transform-gpu hover:scale-110"
                            src={BahaEddine}
                            alt="Baha Eddine"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    flex items-center justify-center" style={{ top: '70%' }}>
                            <div className="absolute inset-0 text-white text-center opacity-0 group-hover:opacity-100
                        transition-opacity duration-300">
                                <h4 className="text-lg font-semibold">Baha Eddine</h4>
                                <span className="block text-sm">CEO-Founder</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

    );
}

export default TeamCard;