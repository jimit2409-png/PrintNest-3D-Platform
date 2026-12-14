
import Header from "../../shared-ui/components/Header";
import Footer from "../../shared-ui/components/Footer";
import Button from "../../shared-ui/components/Button";

function App() {
  const services = [
    {
      title: "Custom 3D Printing",
      description: "Turn your creative ideas into real 3D printed objects.",
      icon: "🖨️",
    },
    {
      title: "Product Catalogue",
      description: "Explore our collection of ready-to-print products.",
      icon: "📦",
    },
    {
      title: "Custom Design Requests",
      description: "Submit your design and get a personalized solution.",
      icon: "🎨",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-blue-50">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-blue-600 font-semibold mb-4">
            WELCOME TO PRINTNEST
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-900">
            Bring Your Ideas to Life with 3D Printing
          </h1>

          <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Discover innovative 3D printed products or request
            custom designs made according to your imagination.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Button onClick={() => alert("Explore Products")}>
              Explore Products
            </Button>

            <Button
              variant="secondary"
              onClick={() => alert("Custom Request")}
            >
              Custom Request
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">
            What We Offer
          </h2>

          <p className="text-gray-600 mt-3">
            Quality 3D printing solutions for your ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="text-4xl mb-5">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-slate-900 text-white text-center px-6 py-16">
        <h2 className="text-3xl font-bold">
          Have an Idea? Let's Print It!
        </h2>

        <p className="text-gray-300 mt-4">
          Start your custom 3D printing journey with PrintNest.
        </p>

        <button
          onClick={() => alert("Request feature coming soon")}
          className="mt-7 bg-blue-600 px-7 py-3 rounded-lg font-semibold"
        >
          Get Started
        </button>
      </section>

      <Footer />
    </div>
  );
}

export default App;
