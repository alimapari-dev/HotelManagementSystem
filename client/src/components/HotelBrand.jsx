import "./hotelBrand.css";

export function HotelLogo({ className = "" }) {
  return <img className={`hotel-logo ${className}`} src={`${import.meta.env.BASE_URL}innsight-premium.svg`}
    width="48" height="48" alt="" aria-hidden="true" decoding="async" />;
}

export default function HotelBrand({ className = "" }) {
  return <span className={`hotel-brand ${className}`} role="img" aria-label="InnSight">
    <HotelLogo />
    <span className="hotel-brand-name" aria-hidden="true">InnSight</span>
  </span>;
}
