import { Container } from './Container';

/** Provides a quiet structural endpoint without duplicating the Contact section. */
export function Footer() {
  return (
    <footer className="border-t border-border py-layout-xl">
      <Container size="content">
        <p className="text-text font-sans text-caption">Vishakha Sarode</p>
        <p className="text-text-muted font-sans text-caption">
          Electronics &amp; Telecommunication Engineering Student · Nashik, Maharashtra, India
        </p>
      </Container>
    </footer>
  );
}
