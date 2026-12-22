import type { IllustrationKey } from '@/src/types/site';

const imagePath = (filename: string) =>
  `${import.meta.env.BASE_URL}assets/aistudio/${filename}`;

export interface ServiceIllustrationProps {
  variant: IllustrationKey;
  className?: string;
}

/**
 * Displays local PEST BUSTERS service photography across every hero,
 * service card, detail page, and residential/commercial segment showcase.
 */
export function ServiceIllustration({ variant, className = '' }: ServiceIllustrationProps) {
  switch (variant) {
    case 'hero-technician':
      return (
        <div
          className={`relative overflow-hidden rounded-[var(--radius-lg)] bg-[#dde6e1] ${className}`}
        >
          <img
            src={imagePath('general_02f919a0.jpeg')}
            alt="Three PEST BUSTERS technicians in uniform reviewing an inspection checklist outside a Nairobi apartment block"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'bed-bug-control':
      return (
        <div className={`relative overflow-hidden bg-[#e7eeea] ${className}`}>
          <img
            src={imagePath('Bedbug_control_51de46ba.png')}
            alt="PEST BUSTERS technician treating bed frame joints and mattress seams for bed bug control"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'cockroach-control':
      return (
        <div className={`relative overflow-hidden bg-[#e5ece8] ${className}`}>
          <img
            src={imagePath('coackroack_control_d02fd97f.jpeg')}
            alt="PEST BUSTERS technician in protective gear applying targeted cockroach treatment around a kitchen cooker and cabinets"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'mosquito-control':
      return (
        <div className={`relative overflow-hidden bg-[#194738] ${className}`}>
          <img
            src={imagePath('Mosquito_control_06d6df28.jpeg')}
            alt="Two PEST BUSTERS technicians misting residential compound hedges for mosquito control"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'residential-fumigation':
      return (
        <div className={`relative overflow-hidden bg-[#e8efeb] ${className}`}>
          <img
            src={imagePath('Bedroom_fumigation_fd4e5e00.png')}  
            alt="PEST BUSTERS technician applying targeted bedroom fumigation along a wooden bed frame"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'sofa-cleaning':
      return (
        <div className={`relative overflow-hidden bg-[#eaece9] ${className}`}>
          <img
            src={imagePath('Sofa_cleaning_eaa363b0.jpeg')}
            alt="Two PEST BUSTERS technicians performing deep upholstery sofa cleaning with extraction equipment"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'mattress-cleaning':
      return (
        <div className={`relative overflow-hidden bg-[#edf2ef] ${className}`}>
          <img
            src={imagePath('Matress_cleaning_bfec83bb.jpeg')}
            alt="Two PEST BUSTERS technicians deep-cleaning and extracting a residential mattress"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'carpet-cleaning':
      return (
        <div className={`relative overflow-hidden bg-[#e4ece7] ${className}`}>
          <img
            src={imagePath('Carpet_Cleaning_7e1cb697.jpeg')}
            alt="Two PEST BUSTERS technicians performing deep extraction carpet cleaning in a living room"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'cleaning-overview':
      return (
        <div
          className={`relative overflow-hidden rounded-[var(--radius-lg)] bg-[#eaf2ee] ${className}`}
        >
          <img
            src={imagePath('Sofa_cleaning_eaa363b0.jpeg')}
            alt="PEST BUSTERS cleaning team deep-cleaning a living room sofa"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'residential-home':
      return (
        <div className={`relative overflow-hidden bg-[#edf2ef] ${className}`}>
          <img
            src={imagePath('Bedroom_fumigation_fd4e5e00.png')}
            alt="PEST BUSTERS technician performing careful residential bedroom treatment"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'commercial-office':
      return (
        <div className={`relative overflow-hidden bg-[#1e4d3d] ${className}`}>
          <img
            src={imagePath('Bussiness_fumigation_2f34429f.jpeg')}
            alt="Two PEST BUSTERS technicians performing commercial warehouse fumigation with thermal fogger and backpack sprayer"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_32%]"
          />
        </div>
      );
  }
}
