import Image from 'next/image';

export const PARTNER_TRUST_LINE =
  'Trusted by the Royal Dutch Tennis Federation (KNLTB) and the Danish Tennis Federation (DTF) to support the development of tennis players under 12.';

const PartnerLogos = ({
  tone = 'white',
  align = 'center',
  className = '',
  logoClassName = 'h-12',
}) => {
  const knltbSrc = tone === 'dark' ? '/logos/knltb-logo-indigo.png' : '/logos/knltb-logo-white.png';
  const dtfSrc =
    tone === 'dark'
      ? '/logos/dansk-tennis-forbund-logo-indigo.png'
      : '/logos/dansk-tennis-forbund-logo-white.png';

  return (
    <div
      className={`flex items-center gap-4 sm:gap-5 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      <Image
        src={knltbSrc}
        alt="KNLTB"
        width={190}
        height={200}
        className={`w-auto ${logoClassName}`}
      />
      <Image
        src={dtfSrc}
        alt="Dansk Tennis Forbund"
        width={446}
        height={448}
        className={`w-auto ${logoClassName}`}
      />
    </div>
  );
};

export default PartnerLogos;
