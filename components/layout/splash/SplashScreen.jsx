import Wrapper from "@/components/shared/wrapper/Wrapper";
import Container from "@/components/shared/container/Container";


export default function SplashScreen() {
  return (
      <Wrapper className = 'splash-screen'>
        <h1 className = 'splash-l-txt'>Mythrivium</h1>
        <Container className = 'splash-content'>
          <hr className = 'splash-hr'/>
          <Container className = 'splash-content-txt'>
            <p className = 'splash-s-txt'>Making art </p>
            <Container className = 'dots'></Container>
          </Container>
        </Container>
        <h2 className = 'splash-side-txt'>
          We are a studio that develops and creates digital art. </h2>
      </Wrapper>
  );
}