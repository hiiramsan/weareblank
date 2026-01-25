import Dither from "./Dither";


const HeroBanner = () => {
    return (
        <div className="h-[40vh]">
            <Dither
                    waveColor={[0.2, 0.5, 0.8]}
                    disableAnimation={false}
                    enableMouseInteraction
                    mouseRadius={0.4}
                    colorNum={6}
                    waveAmplitude={0.7}
                    waveFrequency={3}
                    waveSpeed={0.05}
                />
        </div>
    )
}

export default HeroBanner;



