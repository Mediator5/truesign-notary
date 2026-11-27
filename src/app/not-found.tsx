import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-8xl text-gold-500">404</p>
      <h1 className="mt-4 text-4xl font-medium text-navy-950">This page could not be found.</h1>
      <p className="mt-4 max-w-md text-navy-900/70">The link may be out of date. You can return home or book an appointment directly.</p>
      <div className="mt-8 flex gap-3">
        <Button href="/" variant="navy">Go home</Button>
        <Button href="/book">Book a notary</Button>
      </div>
    </section>
  );
}
