import Container from "@/components/shared/container/Container";


export default function SkeletonNft() {
  return (
      <section className = 'nft-skeleton'>
        <Container className = 'nft-skeleton__first'>
          <Container className = 'nft-skeleton__second'>
            <Container className = 'nft-skeleton__third'>
              <Container className = 'nft-skeleton__last skeleton'/>
            </Container>
          </Container>
        </Container>
        <Container className = 'nft-skeleton__img'/>
        <Container className = 'nft-skeleton__img'/>
        <Container className = 'nft-skeleton__img--large skeleton'/>
        <Container className = 'nft-skeleton__img--small skeleton'/>
      </section>
  );
}
