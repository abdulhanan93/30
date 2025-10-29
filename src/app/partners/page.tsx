import Image from "next/image"
import Link from "next/link"

export default function Partners() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-green-800">Our Partners</h1>
      <p className="text-lg text-green-700">
        We are grateful for the support and collaboration of our esteemed partners. Together, we make a greater impact
        in our community and beyond.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Image src="/partner1.jpg" alt="Partner 1" width={200} height={100} className="mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-green-800">Partner Organization 1</h2>
          <p className="mt-2 text-green-700">Active Company has been a dedicated partner of our NGO, supporting various community welfare and development initiatives.
Their collaboration has significantly strengthened our efforts to bring positive change and sustainable impact.</p>
          <Link href="" className="inline-block mt-4 text-green-600 hover:text-green-800">
            Learn More &rarr;
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Image src="/partner2.png" alt="Partner 2" width={200} height={100} className="mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-green-800">Partner Organization 2</h2>
          <p className="mt-2 text-green-700">Un Cloud IT has been a valuable technology partner, helping our NGO enhance efficiency through innovative digital solutions.
Their continued support in IT infrastructure and cloud services enables us to serve communities more effectively.</p>
          <Link href="partner2.png" className="inline-block mt-4 text-green-600 hover:text-green-800">
            Learn More &rarr;
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Image src="/partner3.jpg" alt="Partner 3" width={200} height={100} className="mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-green-800">Partner Organization 3</h2>
          <p className="mt-2 text-green-700">Kussela Pro stands as a trusted partner, empowering our NGO with strategic support and professional expertise.
Their partnership plays a key role in driving impactful community initiatives and long-term sustainability.</p>
          <Link href="partner3.jpg" className="inline-block mt-4 text-green-600 hover:text-green-800">
            Learn More &rarr;
          </Link>
        </div>
      </div>
      <div className="bg-green-100 p-6 rounded-lg mt-8">
        <h2 className="text-2xl font-semibold text-green-800">Become a Partner</h2>
        <p className="text-lg text-green-700 mt-2">
          Interested in partnering with us? We're always looking for new collaborations to expand our impact.
        </p>
        <Link
          href="/contact"
          className="inline-block mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300"
        >
          Contact Us for Partnership Opportunities
        </Link>
      </div>
    </div>
  )
}