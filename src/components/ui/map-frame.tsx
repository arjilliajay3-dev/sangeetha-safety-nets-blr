"use client";

interface MapFrameProps {
  query?: string;
  className?: string;
}

export default function MapFrame({
  query = "Karthik Nagar, Doddanekundi, Marathahalli, Bengaluru, Karnataka 560037",
  className = "",
}: MapFrameProps) {
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div
      className={`relative w-full h-[340px] rounded-2xl overflow-hidden border border-[#E5E3DC] bg-white ${className}`}
    >
      <iframe
        title={`Google Map - ${query}`}
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full"
      />
    </div>
  );
}
