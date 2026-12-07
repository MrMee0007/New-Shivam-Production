const PRE_MARRIAGE_IMAGES = [
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660130/WhatsApp_Image_2026-12-04_at_1.57.57_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660129/WhatsApp_Image_2026-12-04_at_1.57.56_PM_1.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660130/WhatsApp_Image_2026-12-04_at_1.57.56_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660130/WhatsApp_Image_2026-12-04_at_1.57.57_PM_1.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660130/WhatsApp_Image_2026-12-04_at_1.57.47_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660129/WhatsApp_Image_2026-12-04_at_1.57.45_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660129/WhatsApp_Image_2026-12-04_at_1.57.43_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660129/WhatsApp_Image_2026-12-04_at_1.57.41_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660128/WhatsApp_Image_2026-12-04_at_1.57.38_PM_1.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660129/WhatsApp_Image_2026-12-04_at_1.57.40_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660129/WhatsApp_Image_2026-12-04_at_1.57.36_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660129/WhatsApp_Image_2026-12-04_at_1.57.38_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660128/WhatsApp_Image_2026-12-04_at_1.57.33_PM.jpg",
  "https://res.cloudinary.com/qcz4jg2s/image/upload/v1796660128/WhatsApp_Image_2026-12-04_at_1.57.31_PM.jpg",
];

export default function PreMarriageShowcase() {
  return (
    <section className="bg-[#0a0a0a] px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D4AF6A]">
            Pre-Marriage Shoot
          </p>
          <h2 className="text-4xl font-semibold leading-tight text-[#F5F0E8] md:text-5xl">
            A story before<br /><em>the beginning.</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PRE_MARRIAGE_IMAGES.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Pre-marriage shoot ${index + 1}`}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-lg object-cover"
            />
          ))}
        </div>

      </div>
    </section>
  );
}
