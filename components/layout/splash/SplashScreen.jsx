import Wrapper from "@/components/shared/wrapper/Wrapper";

export default function SplashScreen () {
    return (
        <Wrapper className = 'splash-screen'>
            <h1 className = 'splash-l-txt'>Mythrivium</h1>
            <div className = 'splash-content'>
                <hr className = 'splash-hr'/>
                <div className = 'splash-content-txt'>
                    <p className = 'splash-s-txt'>Making art </p>
                    <div className = "dots"></div>
                </div>
            </div>
            <h2 className = 'splash-side-txt'>
                We are a studio that develops and creates digital art. </h2>
        </Wrapper>
    )
}