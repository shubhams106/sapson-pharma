import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import GetQuoteBtn from "@/components/GetQuoteBtn";

const About = () => {
  const company = {
    name: "Sapson Pharma",
    description:
      "A trusted pharmaceutical company delivering quality medicines with a robust portfolio across therapeutic categories.",
    phone: "+91 74044 10602",
    email: "customercare@sapsonpharma.com",
    gst: "GSTIN: 06CIPPA8674R1ZA",
    address: "#15, Near Sugar Mill, Distt-Kurukshetra, haryana- 136135, India",
    mapQuery: "Pune%20Maharashtra%20India",
  };

  const products = [
    { title: "Tablets", points: ["Antibiotics", "Analgesics", "Antacids"] },
    { title: "Capsules", points: ["Probiotics", "Vitamins", "Pain relief"] },
    {
      title: "Syrups",
      points: ["Cough & Cold", "Digestive", "Pediatric range"],
    },
    {
      title: "Injectables",
      points: ["Cephalosporins", "IV Fluids", "Anesthetics"],
    },
    { title: "Ointments", points: ["Dermatology", "Pain gels", "Antifungal"] },
    {
      title: "Nutraceuticals",
      points: ["Omega-3", "Multivitamins", "Minerals"],
    },
  ];

  return (
    <>
      <div className="">
        <header className="bg-background">
          <section className="container py-16 sm:py-20">
            <h1 className="h1-bold text-dark400_light800">
              About Our Pharma Company
            </h1>
            <p className="mt-4 text-light400_light500 paragraph-semibold">
              {company.description}
            </p>
            <div className="mt-6">
              <GetQuoteBtn />
            </div>
          </section>
        </header>

        <main>
          <section className="container py-12">
            <div className="grid gap-8 md:grid-cols-2">
              <article className="space-y-4">
                <h2 className="text-dark200_light900 h2-semibold">
                  Who We Are
                </h2>
                <p className="text-dark400_light900 paragraph-regular">
                  We focus on efficacy, safety, and affordability, backed by
                  stringent quality controls and compliant manufacturing
                  standards.
                </p>
                <p className="text-dark400_light900 paragraph-regular">
                  Our distribution spans nationwide with a growing international
                  footprint, ensuring reliable availability across markets.
                </p>
              </article>

              <aside className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border bg-card p-6 text-card-foreground">
                  <p className="h1-bold text-dark500_light400">150+</p>
                  <p className="small-medium text-dark300_light900">
                    Product SKUs
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 text-card-foreground">
                  <p className="h1-bold text-dark500_light400">50+</p>
                  <p className="small-medium text-dark300_light900">
                    Cities Served
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 text-card-foreground">
                  <p className="h1-bold text-dark500_light400">10+</p>
                  <p className="small-medium text-dark300_light900">
                    Therapeutic Areas
                  </p>
                </div>
                <div className="rounded-lg border bg-card p-6 text-card-foreground">
                  <p className="h1-bold text-dark500_light400">ISO</p>
                  <p className="small-medium text-dark300_light900">
                    Quality Certified
                  </p>
                </div>
              </aside>
            </div>
          </section>

          <section className="container py-12">
            <h2 className="text-dark200_light900 h2-semibold">
              Product Portfolio
            </h2>
            <p className="mt-2 text-dark400_light900 paragraph-regular">
              A snapshot of our key categories. Detailed catalogs available on
              request.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <Card key={p.title} className="h-full">
                  <CardHeader>
                    <CardTitle>{p.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-1 pl-5 paragraph-regular text-dark400_light800">
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <h2 className="text-dark200_light900 h2-semibold text-center my-6">
            Contact & Compliance
          </h2>
          <section className="container py-12">
            <div className="mt-6 grid gap-8 grid-cols-1 lg:grid-cols-2">
              <div className="space-y-3 text-dark300_light700 body-medium">
                <p className="h3-semibold text-dark100_light900">
                  {company.name}
                </p>
                <p>{company.address}</p>
                <p>Phone: {company.phone}</p>
                <p>Email: {company.email}</p>
                <p>{company.gst}</p>
              </div>

              <div className="overflow-hidden rounded-lg border">
                <iframe
                  title="Company Location on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1725.000200951797!2d76.88647090220994!3d30.15140452321487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390e4b48f52827a5%3A0xdb483cd4fa71eed3!2sSapson%20Pharma%20-%20Best%20PCD%20Pharma%20Franchise%20Company%20In%20India%20%7C%20Deals%20In%20Third%20Party%20manufacturing!5e0!3m2!1sen!2sin!4v1754801929452!5m2!1sen!2sin"
                  className="h-[320px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default About;
