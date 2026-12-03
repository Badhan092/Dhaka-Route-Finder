const BG_IMAGE = "/images/hero-background.jpg";

const GRID = "[background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]";

const Layer = ({className, style}) => (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`} style={style}/>
);

export default function FooterBackdrop() {
    return (
        <>
            {/* Background image: low opacity, desaturated, faded top and bottom */}
            <Layer
                className="inset-0 bg-cover bg-center opacity-[0.06] grayscale [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_70%,transparent)]"
                style={{backgroundImage: `url(${BG_IMAGE})`}}
            />
            {/* Grid, faded at the edges */}
            <Layer className={`inset-0 opacity-60 ${GRID} [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]`}/>
            {/* Ambient glows */}
            <Layer className="-left-24 top-10 h-72 w-72 rounded-full bg-emerald-500/15 blur-[110px]"/>
            <Layer className="-right-24 top-40 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]"/>
            {/* Top accent line */}
            <Layer className="inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"/>
        </>
    );
}