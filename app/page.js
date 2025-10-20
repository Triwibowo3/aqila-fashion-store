import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="relative bg-gradient-to-r from-blue-500 to-blue-700 text-white py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-4">Aqila Fashion Store</h1>
        <p className="text-lg mb-6">
          Tampil stylish setiap hari dengan koleksi fashion terbaik untuk pria & wanita.
        </p>
        <Link
          href="/products"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Belanja Sekarang
        </Link>
      </section>

      {/* Highlight Categories */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-8">
        {[
          { title: "Fashion Wanita", img: "/images/women.jpg" },
          { title: "Fashion Pria", img: "/images/men.jpg" },
          { title: "Fashion Anak", img: "/images/kids.jpg" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={600}
              height={400}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 text-center">
              <h3 className="text-lg font-semibold text-gray-700">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white text-center py-16">
        <h2 className="text-3xl font-bold mb-4">Dapatkan Diskon Spesial!</h2>
        <p className="mb-6">Daftar sekarang dan nikmati promo eksklusif pelanggan baru.</p>
        <Link
          href="/register"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Daftar Sekarang
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        <p>© {new Date().getFullYear()} Aqila Fashion Store. All rights reserved.</p>
      </footer>
    </main>
  );
}
