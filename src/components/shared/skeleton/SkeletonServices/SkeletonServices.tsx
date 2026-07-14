import Container from "@/components/shared/container/Container";


export default function SkeletonServices() {
  return (
      <section className = 'services-skeleton'>
        <Container className = 'skeleton skeleton-image'/>
        <Container className = 'skeleton skeleton-title'/>
        <Container className = 'skeleton-list'>
          {Array.from({ length: 4 }).map((_, i) => (
              <Container key = {i} className = 'skeleton skeleton-line'/>
          ))}
        </Container>
        <Container className = 'skeleton skeleton-image'/>
        <Container className = 'skeleton skeleton-image'/>
      </section>
  );
}
